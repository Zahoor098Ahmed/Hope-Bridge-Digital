import { ApiError, getDb } from "@/lib/server/db";
import { getCatalog } from "@/lib/server/catalog";
import { createPayPalOrder } from "@/lib/server/paypal";
import { body, handler, isEmail, ok, rateLimit, str } from "@/lib/server/http";

export const POST = handler(async (req) => {
  rateLimit(req, "pp-create", 10);
  const b = await body<{ items?: unknown; buyer?: { name?: unknown; email?: unknown } }>(req);
  const buyerName = str(b.buyer?.name, 120);
  const buyerEmail = str(b.buyer?.email, 254).toLowerCase();
  if (buyerName.length < 2) throw new ApiError(400, "Please enter your name.");
  if (!isEmail(buyerEmail)) throw new ApiError(400, "Please enter a valid email address.");
  const ids = Array.isArray(b.items) ? [...new Set(b.items.filter((x): x is string => typeof x === "string"))].slice(0, 30) : [];
  if (!ids.length) throw new ApiError(400, "Your cart is empty.");

  // Prices come from the server catalogue, never from the browser.
  const cat = await getCatalog();
  const items = ids.map((id) => cat.find((p) => p.id === id && p.active)).filter((p): p is NonNullable<typeof p> => !!p);
  if (items.length !== ids.length) throw new ApiError(400, "One of the items is no longer available.");
  const free = items.find((p) => p.price <= 0);
  if (free) throw new ApiError(400, `${free.title} is free. Remove it from your cart and download it from its page.`);
  // never take money for something the buyer could not download
  const noFile = items.find((p) => !p.file && !p.downloadUrl);
  if (noFile) throw new ApiError(409, `${noFile.title} is not available for download yet. Remove it from your cart to continue.`);
  const total = items.reduce((s, p) => s + p.price, 0).toFixed(2);

  const db = await getDb();
  const ref = `HB-${Date.now().toString(36).toUpperCase()}`;
  const paypalOrderId = await createPayPalOrder(total, items.map((p) => p.title).join(", "), ref);
  await db.collection("orders").insertOne({
    ref, paypalOrderId, status: "pending", buyerName, buyerEmail, total: Number(total), currency: "USD",
    items: items.map((p) => ({ id: p.id, title: p.title, price: p.price })),
    createdAt: new Date(),
  });
  return ok({ id: paypalOrderId });
});
