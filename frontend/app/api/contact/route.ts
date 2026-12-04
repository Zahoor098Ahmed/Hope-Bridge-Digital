import { ApiError, getDb } from "@/lib/server/db";
import { notifyContact } from "@/lib/server/email";
import { body, handler, isEmail, ok, rateLimit, str } from "@/lib/server/http";

export const POST = handler(async (req) => {
  rateLimit(req, "contact", 4);
  const b = await body(req);
  const name = str(b.name, 100), email = str(b.email, 254).toLowerCase(), message = str(b.message, 4000);
  if (!name || !isEmail(email) || message.length < 5) throw new ApiError(400, "Please fill in your name, a valid email and a message.");
  if (str(b.website)) return ok(); // honeypot: bots fill this hidden field
  const doc = { name, email, message, role: str(b.role, 40), app: str(b.app, 60) };
  await (await getDb()).collection("contacts").insertOne({ ...doc, status: "new", createdAt: new Date() });
  notifyContact(doc);
  return ok({ ok: true }, 201);
});
