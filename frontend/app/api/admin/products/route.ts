import { ObjectId } from "mongodb";
import { ApiError, filesBucket, getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { builtInProducts, cleanProduct, getCatalog, slugify } from "@/lib/server/catalog";
import { body, handler, ok, str } from "@/lib/server/http";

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
  for (let n = 2; builtInProducts.some((p) => p.id === id) || (await col.findOne({ id })); n++) id = `${base}-${n}`;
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
  if (builtInProducts.some((p) => p.id === id)) {
    await db.collection("product_overrides").updateOne({ id }, { $set: data, $setOnInsert: { id } }, { upsert: true });
  } else {
    const r = await db.collection("products").updateOne({ id }, { $set: data });
    if (!r.matchedCount) throw new ApiError(404, "Product not found.");
  }
  return ok();
});

/**
 * Delete a product: it leaves the website at once and can no longer be bought.
 * It is only marked as deleted, so it can be restored and earlier buyers can still download their file.
 */
export const DELETE = handler(async (req) => {
  await requireAdmin();
  const id = str(new URL(req.url).searchParams.get("id"), 60);
  const db = await getDb();
  if (builtInProducts.some((p) => p.id === id)) {
    await db.collection("product_overrides").updateOne({ id }, { $set: { deleted: true }, $setOnInsert: { id } }, { upsert: true });
  } else {
    const r = await db.collection("products").updateOne({ id }, { $set: { deleted: true } });
    if (!r.matchedCount) throw new ApiError(404, "Product not found.");
  }
  return ok();
});

/** Remove the previously stored file when a product's file is replaced or removed. */
async function dropOldFile(db: Awaited<ReturnType<typeof getDb>>, id: string, keepId: string | undefined) {
  const doc = (await db.collection("product_overrides").findOne({ id })) ?? (await db.collection("products").findOne({ id }));
  const old = (doc?.file as { id?: string } | null | undefined)?.id;
  if (old && old !== keepId && ObjectId.isValid(old)) await filesBucket(db).delete(new ObjectId(old)).catch(() => {});
}
