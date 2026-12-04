import { ObjectId } from "mongodb";
import { ApiError, filesBucket, getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { cleanProduct, getCatalog, slugify } from "@/lib/server/catalog";
import { body, handler, ok, str } from "@/lib/server/http";
import { products as seed } from "@/lib/products";

export const dynamic = "force-dynamic";

export const GET = handler(async () => {
  await requireAdmin();
  return ok({ products: await getCatalog() });
});

/** Create a new product (shown on the website straight away). */
export const POST = handler(async (req) => {
  await requireAdmin();
  const data = cleanProduct(await body(req), false);
  const db = await getDb();
  const col = db.collection("products");
  const base = slugify(String(data.title));
  let id = base;
  for (let n = 2; seed.some((p) => p.id === id) || (await col.findOne({ id })); n++) id = `${base}-${n}`;
  await col.insertOne({ id, ...data, active: data.active !== false, createdAt: new Date() });
  return ok({ id }, 201);
});

/** Edit a product. Built-in products are stored as overrides; custom ones are updated in place. */
export const PATCH = handler(async (req) => {
  await requireAdmin();
  const b = await body(req);
  const id = str(b.id, 60);
  const data = cleanProduct(b, true);
  const db = await getDb();
  if ("file" in data) await dropOldFile(db, id, (data.file as { id: string } | null)?.id);
  if (seed.some((p) => p.id === id)) {
    await db.collection("product_overrides").updateOne({ id }, { $set: data, $setOnInsert: { id } }, { upsert: true });
  } else {
    const r = await db.collection("products").updateOne({ id }, { $set: data });
    if (!r.matchedCount) throw new ApiError(404, "Product not found.");
  }
  return ok();
});

/** Delete a custom product. Built-in products can only be hidden (untick Visible). */
export const DELETE = handler(async (req) => {
  await requireAdmin();
  const id = str(new URL(req.url).searchParams.get("id"), 60);
  if (seed.some((p) => p.id === id)) throw new ApiError(400, "Built-in products can be hidden but not deleted. Untick Visible instead.");
  const db = await getDb();
  await dropOldFile(db, id, undefined);
  await db.collection("products").deleteOne({ id });
  return ok();
});

/** Remove the previously stored file when a product's file is replaced, removed or the product is deleted. */
async function dropOldFile(db: Awaited<ReturnType<typeof getDb>>, id: string, keepId: string | undefined) {
  const doc = (await db.collection("product_overrides").findOne({ id })) ?? (await db.collection("products").findOne({ id }));
  const old = (doc?.file as { id?: string } | null | undefined)?.id;
  if (old && old !== keepId && ObjectId.isValid(old)) await filesBucket(db).delete(new ObjectId(old)).catch(() => {});
}
