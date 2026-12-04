import { requireAdmin } from "@/lib/server/auth";
import { testPayPal } from "@/lib/server/paypal";
import { handler, ok } from "@/lib/server/http";

export const dynamic = "force-dynamic";
/** Admin only. Confirms the PayPal keys in .env.local are accepted by PayPal (no money moves). */
export const POST = handler(async () => {
  await requireAdmin();
  return ok(await testPayPal());
});
