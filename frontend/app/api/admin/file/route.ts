import { Readable } from "node:stream";
import { ObjectId } from "mongodb";
import { ApiError, filesBucket, getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { handler, str } from "@/lib/server/http";

export const dynamic = "force-dynamic";

/** Admin only: open an uploaded product file in the browser (to check it before selling). */
export const GET = handler(async (req) => {
  await requireAdmin();
  const id = str(new URL(req.url).searchParams.get("id"), 40);
  if (!ObjectId.isValid(id)) throw new ApiError(400, "Invalid file.");
  const bucket = filesBucket(await getDb());
  const f = await bucket.find({ _id: new ObjectId(id) }).next();
  if (!f) throw new ApiError(404, "File not found.");
  const pdf = f.filename.toLowerCase().endsWith(".pdf");
  return new Response(Readable.toWeb(bucket.openDownloadStream(f._id)) as ReadableStream, {
    headers: {
      "Content-Type": pdf ? "application/pdf" : "application/zip",
      "Content-Length": String(f.length),
      "Content-Disposition": `${pdf ? "inline" : "attachment"}; filename="${encodeURIComponent(f.filename)}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
