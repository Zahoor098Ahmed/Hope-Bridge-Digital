import { Readable } from "node:stream";
import { ObjectId } from "mongodb";
import { ApiError, filesBucket, getDb } from "@/lib/server/db";
import { readLinkToken } from "@/lib/server/auth";
import { getCatalog } from "@/lib/server/catalog";
import { handler, rateLimit } from "@/lib/server/http";

export const dynamic = "force-dynamic";
const MAX_DOWNLOADS = 10; // per product per order, to discourage link sharing

/** Buyer download: needs a valid signed link AND a paid order that contains the product. */
export const GET = handler(async (req) => {
  rateLimit(req, "download", 20);
  const t = readLinkToken(new URL(req.url).searchParams.get("t") || "");
  if (!t?.r || !t?.p) throw new ApiError(403, "This download link is invalid or has expired.");

  const db = await getDb();
  const order = await db.collection("orders").findOne({ ref: t.r, status: "paid" });
  if (!order || !(order.items as { id: string }[]).some((i) => i.id === t.p)) throw new ApiError(403, "This download link is invalid or has expired.");
  if (((order.dl as Record<string, number> | undefined)?.[t.p] ?? 0) >= MAX_DOWNLOADS) throw new ApiError(429, "Download limit reached. Please contact us and we will send the file again.");

  const product = (await getCatalog()).find((p) => p.id === t.p);
  if (!product?.file || !ObjectId.isValid(product.file.id)) {
    if (product?.downloadUrl) return Response.redirect(product.downloadUrl, 302);
    throw new ApiError(404, "This file is not available.");
  }

  const bucket = filesBucket(db);
  const found = await bucket.find({ _id: new ObjectId(product.file.id) }).next();
  if (!found) throw new ApiError(404, "This file is not available.");
  await db.collection("orders").updateOne({ _id: order._id }, { $inc: { [`dl.${t.p}`]: 1 } });

  const stream = Readable.toWeb(bucket.openDownloadStream(found._id)) as ReadableStream;
  return new Response(stream, {
    headers: {
      "Content-Type": found.filename.toLowerCase().endsWith(".pdf") ? "application/pdf" : found.filename.toLowerCase().endsWith(".zip") ? "application/zip" : "application/octet-stream",
      "Content-Length": String(found.length),
      // plain name for old browsers, exact name (spaces and all) for the rest
      "Content-Disposition": `attachment; filename="${found.filename.replace(/[^ -~]|["\\]/g, "-")}"; filename*=UTF-8''${encodeURIComponent(found.filename)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
