import { ApiError, getDb } from "@/lib/server/db";
import { downloadLink, getCatalog } from "@/lib/server/catalog";
import { capturePayPalOrder, paypalCaptureStatus } from "@/lib/server/paypal";
import { notifyOrder } from "@/lib/server/email";
import { orderPath } from "@/lib/server/auth";
import { body, handler, ok, rateLimit, str } from "@/lib/server/http";

export const POST = handler(async (req) => {
  rateLimit(req, "pp-capture", 10);
  const b = await body(req);
  const id = str(b.orderID, 64);
  if (!id) throw new ApiError(400, "Missing order.");
  const orders = (await getDb()).collection("orders");
  const order = await orders.findOne({ paypalOrderId: id });
  if (!order) throw new ApiError(404, "Order not found.");

  let justPaid = false;
  let payer: { email?: string; name?: string } = { email: order.buyerEmail || order.payerEmail, name: order.buyerName || order.payerName };
  if (order.status !== "paid") {
    // Files are only released once PayPal says the money itself has arrived.
    const held = `PayPal is still reviewing your payment, so your files are not ready yet. Please don't pay again: contact us with order ${order.ref}.`;
    let paidWith: { captureId?: string; payerEmail?: string; payerName?: string };
    if (order.status === "review") {
      if ((await paypalCaptureStatus(order.captureId)) !== "COMPLETED") throw new ApiError(402, held);
      paidWith = { captureId: order.captureId, payerEmail: order.payerEmail, payerName: order.payerName };
    } else {
      const cap = await capturePayPalOrder(id);
      if (cap.status !== "COMPLETED" || Number(cap.amount) !== order.total || cap.currency !== order.currency) throw new ApiError(402, "The payment was not completed.");
      paidWith = { captureId: cap.captureId, payerEmail: cap.payerEmail, payerName: cap.payerName };
      if (cap.captureStatus === "PENDING") {
        await orders.updateOne({ _id: order._id }, { $set: { status: "review", ...paidWith } });
        throw new ApiError(402, held);
      }
      if (cap.captureStatus !== "COMPLETED") throw new ApiError(402, "The payment was not completed.");
    }
    await orders.updateOne({ _id: order._id }, { $set: { status: "paid", paidAt: new Date(), ...paidWith } });
    order.status = "paid";
    justPaid = true;
    payer = { email: order.buyerEmail || paidWith.payerEmail, name: order.buyerName || paidWith.payerName };
  }
  const cat = await getCatalog();
  const origin = new URL(req.url).origin;
  const downloads = (order.items as { id: string; title: string }[]).map((i) => ({ id: i.id, title: i.title, url: ((p) => (p ? downloadLink(p, order.ref, origin) : null))(cat.find((p) => p.id === i.id)) }));
  if (justPaid) {
    const prices = order.items as { price: number }[];
    notifyOrder({ ref: order.ref, total: order.total, items: downloads.map((d, i) => ({ title: d.title, url: d.url, price: prices[i].price })), buyerEmail: payer.email, buyerName: payer.name, viewUrl: `${origin}${orderPath(order.ref)}` });
  }
  return ok({ ref: order.ref, total: order.total, downloads, viewUrl: orderPath(order.ref) });
});
