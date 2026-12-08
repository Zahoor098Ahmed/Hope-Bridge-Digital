import { Binary, type Db } from "mongodb";
import { ApiError, filesBucket, getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";

const MAX = 25 * 1024 * 1024; // 25 MB per file
const PIECE = 3 * 1024 * 1024; // must match the admin panel

function sniff(b: Buffer): "pdf" | "zip" | null {
  if (b.length > 5 && b.subarray(0, 5).toString() === "%PDF-") return "pdf";
  if (b.length > 4 && b[0] === 0x50 && b[1] === 0x4b && (b[2] === 0x03 || b[2] === 0x05)) return "zip";
  return null;
}

/** Best-effort PDF page count (reads the page tree / page objects; null if the file hides them in compressed streams). */
function pdfPages(b: Buffer): number | null {
  const t = b.toString("latin1");
  const counts = [...t.matchAll(/\/Type\s*\/Pages[^>]*?\/Count\s+(\d+)|\/Count\s+(\d+)[^>]*?\/Type\s*\/Pages/g)].map((m) => Number(m[1] ?? m[2]));
  if (counts.length) return Math.max(...counts);
  const n = (t.match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  return n || null;
}

/** Hosting limits one request to about 4.5 MB, so the admin panel sends a file in pieces. */
async function assemble(db: Db, form: FormData, piece: File): Promise<Buffer | null> {
  const id = String(form.get("uploadId") ?? ""), part = Number(form.get("part")), parts = Number(form.get("parts"));
  if (!/^[\w-]{8,64}$/.test(id) || !Number.isInteger(part) || !Number.isInteger(parts) || parts < 1 || parts > 9 || part < 0 || part >= parts || piece.size > PIECE) throw new ApiError(400, "Upload failed. Please try again.");
  const store = db.collection<{ uploadId: string; part: number; data: Binary; createdAt: Date }>("upload_parts");
  await store.deleteMany({ createdAt: { $lt: new Date(Date.now() - 86_400_000) } }); // leftovers of abandoned uploads
  await store.updateOne({ uploadId: id, part }, { $set: { data: new Binary(Buffer.from(await piece.arrayBuffer())), createdAt: new Date() } }, { upsert: true });
  if (part < parts - 1) return null;
  const all = await store.find({ uploadId: id }).sort({ part: 1 }).toArray();
  await store.deleteMany({ uploadId: id });
  if (all.length !== parts) throw new ApiError(400, "Part of the file was lost. Please upload it again.");
  return Buffer.concat(all.map((p) => p.data.buffer));
}

/** Upload a product download file. It is private: buyers reach it only through a signed link after paying. */
export const POST = handler(async (req) => {
  await requireAdmin();
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) throw new ApiError(400, "Choose a file to upload.");
  const db = await getDb();
  const data = await assemble(db, form!, file);
  if (!data) return ok({ more: true });
  if (data.length > MAX) throw new ApiError(413, "That file is too large. The limit is 25 MB.");
  const kind = sniff(data);
  if (!kind) throw new ApiError(400, "Please upload a PDF or ZIP file.");

  const clean = String(form!.get("name") ?? file.name).replace(/[^\w.\- ]+/g, "_").slice(0, 120) || `download.${kind}`;
  const name = clean.toLowerCase().endsWith(`.${kind}`) ? clean : `${clean}.${kind}`;
  const bucket = filesBucket(db);
  const fileId = await new Promise<string>((resolve, reject) => {
    const stream = bucket.openUploadStream(name, { metadata: { kind } });
    stream.on("error", reject);
    stream.on("finish", () => resolve(String(stream.id)));
    stream.end(data);
  });
  return ok({ file: { id: fileId, name, size: data.length, kind, pages: kind === "pdf" ? pdfPages(data) : null, uploadedAt: new Date().toISOString() } }, 201);
});
