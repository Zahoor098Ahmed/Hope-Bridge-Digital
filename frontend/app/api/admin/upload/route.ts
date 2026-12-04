import { ApiError, getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";

const MAX = 2 * 1024 * 1024; // 2 MB per image

/** Identify the real file type from its first bytes (never trust the browser's label). */
function sniff(b: Buffer): string | null {
  if (b.length > 12 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.length > 12 && b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") return "image/webp";
  if (b.length > 6 && (b.subarray(0, 6).toString() === "GIF87a" || b.subarray(0, 6).toString() === "GIF89a")) return "image/gif";
  return null;
}

export const POST = handler(async (req) => {
  await requireAdmin();
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) throw new ApiError(400, "Choose an image to upload.");
  if (file.size > MAX) throw new ApiError(413, "That image is too large. The limit is 2 MB.");
  const data = Buffer.from(await file.arrayBuffer());
  const type = sniff(data);
  if (!type) throw new ApiError(400, "Please upload a JPG, PNG, WebP or GIF image.");

  const r = await (await getDb()).collection("media").insertOne({ type, size: data.length, data, name: file.name.slice(0, 120), createdAt: new Date() });
  return ok({ url: `/api/media/${r.insertedId}` }, 201);
});
