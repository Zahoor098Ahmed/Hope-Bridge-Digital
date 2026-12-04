import { ApiError } from "@/lib/server/db";
import { checkAdminCredentials, startAdminSession } from "@/lib/server/auth";
import { body, handler, ok, rateLimit, str } from "@/lib/server/http";

export const POST = handler(async (req) => {
  rateLimit(req, "admin-login", 5, 5 * 60_000);
  const b = await body(req);
  const pw = typeof b.password === "string" ? b.password.slice(0, 200) : "";
  if (!checkAdminCredentials(str(b.username, 100), pw)) throw new ApiError(401, "Wrong username or password.");
  await startAdminSession();
  return ok();
});
