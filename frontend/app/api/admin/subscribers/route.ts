import { ObjectId } from "mongodb";
import { ApiError, getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok, str } from "@/lib/server/http";

export const DELETE = handler(async (req) => {
  await requireAdmin();
  const id = str(new URL(req.url).searchParams.get("id"), 40);
  if (!ObjectId.isValid(id)) throw new ApiError(400, "Invalid request.");
  await (await getDb()).collection("subscribers").deleteOne({ _id: new ObjectId(id) });
  return ok();
});
