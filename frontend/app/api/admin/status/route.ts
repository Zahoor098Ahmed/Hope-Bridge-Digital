import { dbConfigured } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { emailConfigured } from "@/lib/server/email";
import { handler, ok } from "@/lib/server/http";

export const dynamic = "force-dynamic";
/** Which integrations are switched on (booleans only, never secrets). */
export const GET = handler(async () => {
  await requireAdmin();
  return ok({
    database: dbConfigured(),
    paypal: !!(process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET),
    paypalMode: process.env.PAYPAL_ENV === "live" ? "live" : "sandbox",
    email: emailConfigured(),
  });
});
