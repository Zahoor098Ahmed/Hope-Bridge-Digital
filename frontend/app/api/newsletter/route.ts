import { ApiError, getDb } from "@/lib/server/db";
import { notifySubscriber } from "@/lib/server/email";
import { body, handler, isEmail, ok, rateLimit, str } from "@/lib/server/http";

export const POST = handler(async (req) => {
  rateLimit(req, "news", 5);
  const b = await body(req);
  const email = str(b.email, 254).toLowerCase();
  if (!isEmail(email)) throw new ApiError(400, "Please enter a valid email address.");
  if (str(b.website)) return ok();
  const r = await (await getDb()).collection("subscribers").updateOne(
    { email },
    { $setOnInsert: { email, source: str(b.source, 40) || "site", createdAt: new Date() } },
    { upsert: true },
  );
  if (r.upsertedCount) notifySubscriber(email); // only brand-new signups
  return ok({ ok: true }, 201);
});
