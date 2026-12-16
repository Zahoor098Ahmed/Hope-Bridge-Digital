import { getDb } from "@/lib/server/db";
import { orderPath, requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";

export const dynamic = "force-dynamic";
export const GET = handler(async () => {
  await requireAdmin();
  const db = await getDb();
  const [contacts, subscribers, orders, paid] = await Promise.all([
    db.collection("contacts").find().sort({ createdAt: -1 }).limit(200).toArray(),
    db.collection("subscribers").find().sort({ createdAt: -1 }).limit(500).toArray(),
    db.collection("orders").find().sort({ createdAt: -1 }).limit(200).toArray(),
    db.collection("orders").aggregate([{ $match: { status: "paid", total: { $gt: 0 } } }, { $group: { _id: null, revenue: { $sum: "$total" }, count: { $sum: 1 } } }]).toArray(),
  ]);
  const clean = <T extends { _id: unknown }>(r: T[]) => r.map((x) => ({ ...x, _id: String(x._id) }));
  return ok({
    stats: { revenue: paid[0]?.revenue ?? 0, paidOrders: paid[0]?.count ?? 0, messages: contacts.length, newMessages: contacts.filter((c) => c.status === "new").length, subscribers: subscribers.length },
    contacts: clean(contacts), subscribers: clean(subscribers),
    orders: clean(orders).map((o) => ({ ...o, viewUrl: o.status === "paid" ? orderPath(String(o.ref)) : undefined })),
  });
});
