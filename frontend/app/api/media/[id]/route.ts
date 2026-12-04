import { ObjectId, Binary } from "mongodb";
import { getDb } from "@/lib/server/db";

/** Public: serves an uploaded product image. Files never change, so they can be cached for a year. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!ObjectId.isValid(id)) return new Response("Not found", { status: 404 });
  try {
    const doc = await (await getDb()).collection("media").findOne({ _id: new ObjectId(id) });
    if (!doc) return new Response("Not found", { status: 404 });
    const bytes = (doc.data as Binary).buffer;
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": doc.type,
        "Content-Length": String(bytes.length),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
