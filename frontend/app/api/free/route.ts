import { randomBytes } from "node:crypto";
import { ApiError, getDb } from "@/lib/server/db";
import { downloadLink, getCatalog } from "@/lib/server/catalog";
import { orderPath } from "@/lib/server/auth";
import { notifyFree } from "@/lib/server/email";
import { body, handler, isEmail, ok, rateLimit, str } from "@/lib/server/http";

/** A free download: name and email, no payment. It is saved as a $0 order, so links and limits work like any order. */
export const POST = handler(async (req) => {
  rateLimit(req, "free", 6);
  const b = await body(req);
  const name = str(b.name, 120), email = str(b.email, 254).toLowerCase();
  if (name.length < 2) throw new ApiError(400, "Please enter your name.");
  if (!isEmail(email)) throw new ApiError(400, "Please enter a valid email address.");
  if (str(b.website)) return ok(); // honeypot: bots fill this hidden field

  const product = (await getCatalog()).find((p) => p.id === str(b.id, 60) && p.active);
  if (!product || product.price !== 0) throw new ApiError(400, "This item is not available as a free download.");
  if (!product.file && !product.downloadUrl) throw new ApiError(409, "This file is not ready yet. Please try again later.");

  const ref = `HB-FREE-${Date.now().toString(36).toUpperCase()}${randomBytes(3).toString("hex").toUpperCase()}`;
  await (await getDb()).collection("orders").insertOne({
    ref, status: "paid", free: true, total: 0, currency: "USD", buyerName: name, buyerEmail: email, payerEmail: email,
    items: [{ id: product.id, title: product.title, price: 0 }],
    createdAt: new Date(), paidAt: new Date(),
  });
  const viewUrl = orderPath(ref);
  const origin = new URL(req.url).origin;
  notifyFree({ email, name, title: product.title, url: downloadLink(product, ref, origin), viewUrl: origin + viewUrl });
  return ok({ viewUrl }, 201);
});
