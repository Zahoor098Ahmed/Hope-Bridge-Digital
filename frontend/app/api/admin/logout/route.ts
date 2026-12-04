import { endAdminSession } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";

export const POST = handler(async () => {
  await endAdminSession();
  return ok();
});
