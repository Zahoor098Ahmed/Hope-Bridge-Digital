import { isAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";

export const dynamic = "force-dynamic";
export const GET = handler(async () => ok({ admin: await isAdmin() }));
