import { ObjectId } from "mongodb";
import { ApiError, getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { body, handler, ok, str } from "@/lib/server/http";

export const PATCH = handler(async (req) => {
  await requireAdmin();
  const b = await body(req);
  const id = str(b.id, 40), status = str(b.status, 10);
  if (!ObjectId.isValid(id) || !["new", "read", "done"].includes(status)) throw new ApiError(400, "Invalid request.");
  await (await getDb()).collection("contacts").updateOne({ _id: new ObjectId(id) }, { $set: { status } });
  return ok();
});

export const DELETE = handler(async (req) => {
  await requireAdmin();
  const id = str(new URL(req.url).searchParams.get("id"), 40);
  if (!ObjectId.isValid(id)) throw new ApiError(400, "Invalid request.");
  await (await getDb()).collection("contacts").deleteOne({ _id: new ObjectId(id) });
  return ok();
});
