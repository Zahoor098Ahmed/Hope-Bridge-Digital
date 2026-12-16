"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight, CheckCircle2, CircleAlert, Download, Inbox, LayoutDashboard, LogOut, Mail, Menu, Package, RefreshCw,
  FileText, ImagePlus, Plus, Search, Settings, ShoppingBag, Trash2, Upload, Users, X,
} from "lucide-react";
import { BUNDLE_PRICE, detailsOf, money, products as seed } from "@/lib/products";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;
type Data = { stats: Record<string, number>; contacts: Row[]; subscribers: Row[]; orders: Row[] };
type Prod = {
  id: string; title: string; price: number; active: boolean; downloadUrl?: string; type: "eBook" | "Printable" | "Token Economy" | "Bundle";
  blurb: string; emoji: string; bg: string; pages: string; format: string; badge?: string; image?: string; featured?: boolean; custom?: boolean; deleted?: boolean; file?: { id: string; name: string; size: number; kind?: "pdf" | "zip"; pages?: number | null; uploadedAt?: string | null } | null;
  sold: { etsy?: string; gumroad?: string; payhip?: string; tpt?: string };
  details?: { description: string; includes: string[]; forWho: string[]; previews: string[]; faq: { q: string; a: string }[] };
};
type Status = { database: boolean; paypal: boolean; paypalMode: string; email: boolean };

const EMPTY: Data = { stats: { revenue: 0, paidOrders: 0, messages: 0, newMessages: 0, subscribers: 0 }, contacts: [], subscribers: [], orders: [] };

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "messages", label: "Messages", icon: Inbox },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "products", label: "Products", icon: Package },
  { id: "subscribers", label: "Subscribers", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
] as const;
type Tab = (typeof NAV)[number]["id"];

const fmt = (d: string) => new Date(d).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
const day = (d: string) => new Date(d).toLocaleDateString([], { month: "short", day: "numeric" });

function csv(name: string, rows: (string | number)[][]) {
  const body = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body], { type: "text/csv" }));
  a.download = name;
  a.click();
}

const card = "rounded-2xl border border-[#10201f]/15 bg-white shadow-[0_1px_0_rgba(16,32,31,0.04),0_8px_24px_-12px_rgba(16,32,31,0.18)]";
const field = "min-h-10 w-full rounded-lg border border-[#10201f]/25 bg-white px-3 text-sm font-semibold outline-none focus:border-[#7a5af5] focus:ring-4 focus:ring-[#7a5af5]/15";

/* ─────────────────────────── login ─────────────────────────── */
function Login({ onDone }: { onDone: () => void }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
      if (!r.ok) throw new Error((await r.json()).error || "Could not sign in.");
      onDone();
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="grid min-h-dvh place-items-center bg-[#fffdf5] p-4 [background-image:radial-gradient(circle,rgba(16,32,31,0.07)_1.2px,transparent_1.4px)] [background-size:20px_20px]">
      <form onSubmit={submit} className="w-full max-w-[420px] rounded-[28px] border-2 border-[#10201f] bg-white p-7 shadow-[8px_8px_0_#10201f]">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl border-2 border-[#10201f] bg-[#ffe45e] font-display text-xl">HB</span>
          <div>
            <p className="font-display text-2xl leading-none">Admin panel</p>
            <p className="text-sm font-semibold text-[#10201f]/60">Hope Bridge Digital</p>
          </div>
        </div>
        <label className="mb-4 grid gap-1.5 text-sm font-extrabold">Username<input name="username" required autoComplete="username" className="min-h-12 rounded-xl border-2 border-[#10201f] px-4 font-semibold" /></label>
        <label className="mb-4 grid gap-1.5 text-sm font-extrabold">Password<input name="password" type="password" required autoComplete="current-password" className="min-h-12 rounded-xl border-2 border-[#10201f] px-4 font-semibold" /></label>
        {err && <p role="alert" className="mb-3 text-sm font-bold text-[#c2410c]">{err}</p>}
        <button disabled={busy} className="min-h-12 w-full cursor-pointer rounded-full border-2 border-[#10201f] bg-[#ff6b4a] font-extrabold text-white shadow-[4px_4px_0_#10201f] transition hover:-translate-y-0.5 disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}

/* ─────────────────────────── small pieces ─────────────────────────── */
function Stat({ label, value, icon: Icon, tone, hint }: { label: string; value: ReactNode; icon: typeof Mail; tone: string; hint?: string }) {
  return (
    <div className={`${card} flex items-center gap-4 p-5`}>
      <span className="grid size-12 shrink-0 place-items-center rounded-xl" style={{ background: tone }}><Icon size={22} /></span>
      <div className="min-w-0">
        <p className="text-xs font-extrabold tracking-wide text-[#10201f]/55 uppercase">{label}</p>
        <p className="font-display text-3xl leading-tight">{value}</p>
        {hint && <p className="text-xs font-semibold text-[#10201f]/55">{hint}</p>}
      </div>
    </div>
  );
}

function Empty({ icon: Icon, title, text }: { icon: typeof Mail; title: string; text: string }) {
  return (
    <div className="grid place-items-center px-6 py-14 text-center">
      <span className="mb-3 grid size-14 place-items-center rounded-2xl bg-[#fdeeb4]"><Icon size={26} /></span>
      <p className="font-display text-xl">{title}</p>
      <p className="mt-1 max-w-[340px] text-sm font-semibold text-[#10201f]/60">{text}</p>
    </div>
  );
}

function Pill({ children, tone = "#fdeeb4" }: { children: ReactNode; tone?: string }) {
  return <span className="inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold" style={{ background: tone }}>{children}</span>;
}

function Toolbar({ q, setQ, children }: { q: string; setQ: (v: string) => void; children?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <label className="relative min-w-[220px] flex-1 sm:max-w-[340px]">
        <Search size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 opacity-50" />
        <span className="sr-only">Search</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className={`${field} pl-9`} />
      </label>
      {children}
    </div>
  );
}

function Revenue({ orders }: { orders: Row[] }) {
  const days = useMemo(() => {
    const out: { label: string; total: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const key = d.toDateString();
      out.push({ label: d.toLocaleDateString([], { weekday: "short" }), total: orders.filter((o) => o.status === "paid" && new Date(o.createdAt).toDateString() === key).reduce((s, o) => s + o.total, 0) });
    }
    return out;
  }, [orders]);
  const max = Math.max(1, ...days.map((d) => d.total));
  return (
    <div className="flex h-44 items-end gap-3">
      {days.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-xs font-bold">{d.total ? money(d.total) : ""}</span>
          <div className="flex w-full flex-1 items-end">
            <div className="w-full rounded-t-lg bg-[#7a5af5] transition-[height] duration-700" style={{ height: `${Math.max(4, (d.total / max) * 100)}%`, opacity: d.total ? 1 : 0.2 }} />
          </div>
          <span className="text-xs font-bold text-[#10201f]/60">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────── main ─────────────────────────── */
export function AdminDashboard() {
  const [admin, setAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [nav, setNav] = useState(false);
  const [data, setData] = useState<Data>(EMPTY);
  const [prods, setProds] = useState<Prod[]>([]);
  const [status, setStatus] = useState<Status | null>(null);
  const [dbError, setDbError] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2400); };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [a, b, c] = await Promise.all([fetch("/api/admin/overview", { cache: "no-store" }), fetch("/api/admin/products", { cache: "no-store" }), fetch("/api/admin/status", { cache: "no-store" })]);
      if (a.status === 401) return setAdmin(false);
      if (c.ok) setStatus(await c.json());
      if (b.ok) setProds((await b.json()).products);
      if (a.ok) { setData(await a.json()); setDbError(""); }
      else setDbError((await a.json()).error || "Could not load data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/me", { cache: "no-store" }).then((r) => r.json()).then((d) => setAdmin(!!d.admin)).catch(() => setAdmin(false));
  }, []);
  useEffect(() => { if (admin) load(); }, [admin, load]);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setData(EMPTY);
    setAdmin(false);
  }

  if (admin === null) return <div className="grid min-h-dvh place-items-center font-bold">Loading…</div>;
  if (!admin) return <Login onDone={() => setAdmin(true)} />;

  const s = data.stats;
  const current = NAV.find((n) => n.id === tab)!;

  const Sidebar = (
    <nav aria-label="Admin sections" className="flex h-full flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <span className="grid size-10 place-items-center rounded-xl bg-[#ffe45e] font-display text-lg text-[#10201f]">HB</span>
        <div className="leading-tight">
          <p className="font-display text-lg text-white">Hope Bridge</p>
          <p className="text-[0.65rem] font-extrabold tracking-[0.3em] text-white/50 uppercase">Admin</p>
        </div>
      </div>
      <ul className="grid gap-1">
        {NAV.map(({ id, label, icon: Icon }) => {
          const on = tab === id;
          const badge = id === "messages" ? s.newMessages : 0;
          return (
            <li key={id}>
              <button
                onClick={() => { setTab(id); setNav(false); }}
                aria-current={on ? "page" : undefined}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-bold transition ${on ? "bg-white text-[#10201f]" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon size={18} /> {label}
                {badge > 0 && <span className="ml-auto grid min-w-5 place-items-center rounded-full bg-[#ff6b4a] px-1.5 text-[0.7rem] font-extrabold text-white">{badge}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <button onClick={logout} className="mt-auto flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-white/75 transition hover:bg-white/10 hover:text-white">
        <LogOut size={18} /> Sign out
      </button>
    </nav>
  );

  return (
    <div className="min-h-dvh bg-[#f6f3ea] text-[#10201f]">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 bg-[#0f3b40] p-5 lg:block">{Sidebar}</aside>
      {/* mobile drawer */}
      {nav && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setNav(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-[#0f3b40] p-5">{Sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#10201f]/10 bg-[#f6f3ea]/90 px-4 py-3 backdrop-blur sm:px-8">
          <button onClick={() => setNav((v) => !v)} aria-label="Open menu" className="grid size-10 cursor-pointer place-items-center rounded-lg border border-[#10201f]/20 bg-white lg:hidden">{nav ? <X size={18} /> : <Menu size={18} />}</button>
          <h1 className="font-display text-2xl">{current.label}</h1>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => load().then(() => flash("Refreshed"))} className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#10201f]/20 bg-white px-3 text-sm font-bold">
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> <span className="hidden sm:inline">Refresh</span>
            </button>
            <a href="/" target="_blank" rel="noopener noreferrer" className="hidden min-h-10 items-center rounded-lg bg-[#10201f] px-3 text-sm font-bold text-white no-underline sm:inline-flex">View site ↗</a>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-8">
          {dbError && (
            <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl border border-[#c2410c]/30 bg-[#fff1e8] p-4 text-sm font-semibold text-[#9a3412]">
              <CircleAlert size={18} className="mt-0.5 shrink-0" />
              <p>{dbError} <button onClick={() => setTab("settings")} className="cursor-pointer font-extrabold underline">See setup steps</button></p>
            </div>
          )}

          {tab === "overview" && <Overview data={data} status={status} go={setTab} products={prods} />}
          {tab === "messages" && <Messages rows={data.contacts} reload={load} flash={flash} />}
          {tab === "orders" && <Orders rows={data.orders} />}
          {tab === "products" && <Products prods={prods} reload={load} flash={flash} />}
          {tab === "subscribers" && <Subscribers rows={data.subscribers} reload={load} flash={flash} />}
          {tab === "settings" && <SettingsTab status={status} />}
        </main>
      </div>

      {toast && <div role="status" className="fixed right-5 bottom-5 z-[60] rounded-full bg-[#10201f] px-5 py-2.5 text-sm font-bold text-white shadow-lg">{toast}</div>}
    </div>
  );
}

/* ─────────────────────────── tabs ─────────────────────────── */
function Overview({ data, status, go, products }: { data: Data; status: Status | null; go: (t: Tab) => void; products: Prod[] }) {
  const s = data.stats;
  const setup = [
    ["Database (MongoDB)", status?.database],
    ["PayPal checkout", status?.paypal],
    ["Email (Resend)", status?.email],
  ] as const;
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Revenue" value={money(s.revenue)} icon={ShoppingBag} tone="#c8f7e1" hint={`${s.paidOrders} paid orders`} />
        <Stat label="New messages" value={s.newMessages} icon={Inbox} tone="#fde1f8" hint={`${s.messages} in total`} />
        <Stat label="Subscribers" value={s.subscribers} icon={Users} tone="#fdeeb4" />
        <Stat label="Products" value={products.filter((p) => !p.deleted).length} icon={Package} tone="#dcd6ff" hint={`${products.filter((p) => p.active).length} visible`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className={`${card} p-5`}>
          <h2 className="mb-4 text-lg">Revenue, last 7 days</h2>
          <Revenue orders={data.orders} />
        </section>
        <section className={`${card} p-5`}>
          <h2 className="mb-4 text-lg">Setup checklist</h2>
          <ul className="grid gap-3">
            {setup.map(([l, v]) => (
              <li key={l} className="flex items-center gap-3 text-sm font-bold">
                {v ? <CheckCircle2 size={18} className="text-[#18a57b]" /> : <CircleAlert size={18} className="text-[#ef7d4f]" />}
                {l}
                <Pill tone={v ? "#c8f7e1" : "#ffe3cf"}>{v ? "Connected" : "Not set"}</Pill>
              </li>
            ))}
          </ul>
          <button onClick={() => go("settings")} className="mt-4 cursor-pointer text-sm font-extrabold underline underline-offset-4">How to connect</button>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={`${card} p-5`}>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-lg">Latest messages</h2><button onClick={() => go("messages")} className="cursor-pointer text-sm font-extrabold underline">View all</button></div>
          {!data.contacts.length ? <Empty icon={Inbox} title="No messages yet" text="Contact form messages will show up here." /> : (
            <ul className="divide-y divide-[#10201f]/10">
              {data.contacts.slice(0, 5).map((c) => (
                <li key={c._id} className="flex items-center gap-3 py-2.5 text-sm">
                  <span className={`size-2 shrink-0 rounded-full ${c.status === "new" ? "bg-[#ff6b4a]" : "bg-[#10201f]/20"}`} />
                  <span className="min-w-0 flex-1"><b className="block truncate">{c.name}</b><span className="block truncate text-[#10201f]/60">{c.message}</span></span>
                  <span className="shrink-0 text-xs font-semibold text-[#10201f]/50">{day(c.createdAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className={`${card} p-5`}>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-lg">Latest orders</h2><button onClick={() => go("orders")} className="cursor-pointer text-sm font-extrabold underline">View all</button></div>
          {!data.orders.length ? <Empty icon={ShoppingBag} title="No orders yet" text="Paid PayPal orders will appear here." /> : (
            <ul className="divide-y divide-[#10201f]/10">
              {data.orders.slice(0, 5).map((o) => (
                <li key={o._id} className="flex items-center gap-3 py-2.5 text-sm">
                  <span className="min-w-0 flex-1"><b className="block">{o.ref}</b><span className="block truncate text-[#10201f]/60">{o.buyerName || o.payerName || ""}{(o.buyerEmail || o.payerEmail) ? ` · ${o.buyerEmail || o.payerEmail}` : ""}</span><span className="block truncate text-[#10201f]/60">{(o.items as Row[]).map((i) => i.title).join(", ")}</span></span>
                  <Pill tone={o.status === "paid" ? "#c8f7e1" : "#fdeeb4"}>{o.status}</Pill>
                  <b>{money(o.total)}</b>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function Messages({ rows, reload, flash }: { rows: Row[]; reload: () => Promise<void>; flash: (m: string) => void }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState<"all" | "new" | "read" | "done">("all");
  const [sel, setSel] = useState<string | null>(null);
  const list = rows.filter((c) => (f === "all" || c.status === f) && (c.name + c.email + c.message).toLowerCase().includes(q.toLowerCase()));
  const open = rows.find((c) => c._id === sel) ?? list[0];

  async function set(id: string, status: string) {
    await fetch("/api/admin/messages", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    await reload();
    flash(`Marked as ${status}`);
  }

  return (
    <div>
      <Toolbar q={q} setQ={setQ}>
        <div className="flex gap-1.5">
          {(["all", "new", "read", "done"] as const).map((x) => (
            <button key={x} onClick={() => setF(x)} className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-bold capitalize ${f === x ? "bg-[#10201f] text-white" : "border border-[#10201f]/20 bg-white"}`}>{x}</button>
          ))}
        </div>
      </Toolbar>
      <div className={`${card} grid min-h-[480px] overflow-hidden lg:grid-cols-[360px_1fr]`}>
        <ul className="max-h-[620px] divide-y divide-[#10201f]/10 overflow-y-auto border-b border-[#10201f]/10 lg:border-r lg:border-b-0">
          {!list.length && <li><Empty icon={Inbox} title="No messages" text="Nothing matches this filter." /></li>}
          {list.map((c) => (
            <li key={c._id}>
              <button onClick={() => { setSel(c._id); if (c.status === "new") set(c._id, "read"); }} className={`flex w-full cursor-pointer gap-3 px-4 py-3 text-left transition hover:bg-[#fdf8ee] ${open?._id === c._id ? "bg-[#fdf8ee]" : ""}`}>
                <span className={`mt-1.5 size-2.5 shrink-0 rounded-full ${c.status === "new" ? "bg-[#ff6b4a]" : c.status === "done" ? "bg-[#18a57b]" : "bg-[#10201f]/20"}`} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2"><b className="truncate text-sm">{c.name}</b><span className="shrink-0 text-xs text-[#10201f]/50">{day(c.createdAt)}</span></span>
                  <span className="line-clamp-2 text-xs font-semibold text-[#10201f]/60">{c.message}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="p-6">
          {!open ? <Empty icon={Mail} title="Select a message" text="Pick a message on the left to read it." /> : (
            <article>
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl">{open.name}</h2>
                  <a href={`mailto:${open.email}`} className="text-sm font-bold text-[#7a5af5] underline">{open.email}</a>
                </div>
                <div className="flex gap-2"><Pill tone="#e4deff">{open.role || "—"}</Pill><Pill tone="#b3fbff">{open.app || "All apps"}</Pill></div>
              </div>
              <p className="mb-1 text-xs font-bold text-[#10201f]/50">{fmt(open.createdAt)}</p>
              <p className="rounded-xl bg-[#fdf8ee] p-4 text-[0.95rem] leading-relaxed font-medium whitespace-pre-wrap">{open.message}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={`mailto:${open.email}?subject=Re: your message to Hope Bridge Digital`} className="inline-flex min-h-10 items-center rounded-lg bg-[#ff6b4a] px-4 text-sm font-extrabold text-white no-underline">Reply by email</a>
                <button onClick={async () => { if (!confirm("Delete this message for good?")) return; await fetch(`/api/admin/messages?id=${open._id}`, { method: "DELETE" }); setSel(null); await reload(); flash("Message deleted"); }} className="ml-auto inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#c2410c]/40 px-3 text-sm font-bold text-[#c2410c]"><Trash2 size={14} /> Delete</button>
                {(["new", "read", "done"] as const).map((st) => (
                  <button key={st} onClick={() => set(open._id, st)} className={`min-h-10 cursor-pointer rounded-lg px-4 text-sm font-bold capitalize ${open.status === st ? "bg-[#10201f] text-white" : "border border-[#10201f]/20 bg-white"}`}>{st}</button>
                ))}
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}

function Orders({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState<"all" | "paid" | "review" | "pending">("all");
  const [open, setOpen] = useState<string | null>(null);
  const list = rows.filter((o) => (f === "all" || o.status === f) && (o.ref + (o.buyerName || o.payerName || "") + (o.buyerEmail || o.payerEmail || "") + (o.items as Row[]).map((i) => i.title).join(" ")).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <Toolbar q={q} setQ={setQ}>
        <div className="flex gap-1.5">
          {(["all", "paid", "review", "pending"] as const).map((x) => <button key={x} onClick={() => setF(x)} className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-bold capitalize ${f === x ? "bg-[#10201f] text-white" : "border border-[#10201f]/20 bg-white"}`}>{x}</button>)}
        </div>
        <button onClick={() => csv("orders.csv", [["Order", "Date", "Status", "Total", "Name", "Email", "Items"], ...list.map((o) => [o.ref, fmt(o.createdAt), o.free ? "free download" : o.status, o.total, o.buyerName || o.payerName || "", o.buyerEmail || o.payerEmail || "", (o.items as Row[]).map((i) => i.title).join("; ")])])} className="ml-auto inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#10201f]/20 bg-white px-3 text-sm font-bold"><Download size={15} /> Export CSV</button>
      </Toolbar>
      <div className={`${card} overflow-x-auto`}>
        {!list.length ? <Empty icon={ShoppingBag} title="No orders" text="Orders appear here after a PayPal checkout." /> : (
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[#fdf8ee] text-xs tracking-wide uppercase"><tr>{["Order", "Date", "Buyer", "Items", "Status", "Total"].map((h) => <th key={h} className="px-4 py-3 font-extrabold">{h}</th>)}</tr></thead>
            <tbody>
              {list.map((o) => (
                <tr key={o._id} onClick={() => setOpen(open === o._id ? null : o._id)} className="cursor-pointer border-t border-[#10201f]/10 align-top hover:bg-[#fdf8ee]/60">
                  <td className="px-4 py-3 font-bold">{o.ref}</td>
                  <td className="px-4 py-3">{fmt(o.createdAt)}</td>
                  <td className="px-4 py-3">{(o.buyerEmail || o.payerEmail) ? <><span className="block font-bold">{o.buyerName || o.payerName || "—"}</span><span className="text-[#1b3b3f]">{o.buyerEmail || o.payerEmail}</span></> : <span className="opacity-40">—</span>}</td>
                  <td className="px-4 py-3">{open === o._id ? (
                    <div className="grid gap-1.5">
                      <ul className="grid gap-1">{(o.items as Row[]).map((i) => <li key={i.id}>{i.title} · {money(i.price)}{(o.dl as Record<string, number> | undefined)?.[i.id] ? <span className="ml-1.5 text-xs font-bold text-[#0f7a5a]">downloaded {(o.dl as Record<string, number>)[i.id]}×</span> : null}</li>)}</ul>
                      {o.viewUrl ? <a href={String(o.viewUrl)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex w-fit items-center gap-1 text-xs font-extrabold underline underline-offset-4">Open buyer order page <ArrowUpRight size={12} /></a> : null}
                    </div>
                  ) : `${(o.items as Row[]).length} item${(o.items as Row[]).length === 1 ? "" : "s"}`}</td>
                  <td className="px-4 py-3"><Pill tone={o.status === "paid" ? "#c8f7e1" : "#fdeeb4"}>{o.free ? "free download" : o.status}</Pill></td>
                  <td className="px-4 py-3 font-bold">{money(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const blank = (): Prod => ({
  id: "", title: "", price: 1, active: true, type: "Printable", blurb: "", emoji: "📘", bg: "#fdeeb4", pages: "", format: "PDF · Print at home",
  badge: "", image: "", featured: false, downloadUrl: "", sold: {},
  details: { description: "", includes: [], forWho: [], previews: ["Cover", "Page 1", "Page 2", "Page 3"], faq: [] },
});

const lines = (v: string) => v.split("\n").map((x) => x.trim()).filter(Boolean);

function Products({ prods, reload, flash }: { prods: Prod[]; reload: () => Promise<void>; flash: (m: string) => void }) {
  const [edit, setEdit] = useState<Prod | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [q, setQ] = useState("");

  const [showDeleted, setShowDeleted] = useState(false);
  const gone = prods.filter((p) => p.deleted).length;
  const list = prods.filter((p) => !!p.deleted === showDeleted && p.title.toLowerCase().includes(q.toLowerCase()));

  function openEdit(p: Prod) {
    // fill the detail-page fields from the built-in copy so they can be edited
    const d = p.details ?? detailsOf(p as never);
    setEdit({ ...p, sold: { ...p.sold }, details: { ...d, faq: d.faq.map((f) => ({ ...f })) } });
    setIsNew(false);
  }

  async function toggle(p: Prod) {
    const r = await fetch("/api/admin/products", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, active: !p.active }) });
    if (r.ok) { flash(p.active ? "Hidden from the shop" : "Now visible"); reload(); }
  }
  async function remove(p: Prod) {
    if (!confirm(`Delete "${p.title}"? It leaves the website straight away. You can restore it from the Deleted list.`)) return;
    const r = await fetch(`/api/admin/products?id=${p.id}`, { method: "DELETE" });
    if (r.ok) { flash("Product deleted"); reload(); } else flash((await r.json()).error);
  }
  async function restore(p: Prod) {
    const r = await fetch("/api/admin/products", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, deleted: false }) });
    if (r.ok) { flash("Product restored"); reload(); } else flash((await r.json()).error);
  }

  return (
    <div>
      <Toolbar q={q} setQ={setQ}>
        {(gone > 0 || showDeleted) && <button onClick={() => setShowDeleted(!showDeleted)} className="min-h-10 cursor-pointer rounded-lg border border-[#10201f]/20 bg-white px-4 text-sm font-bold">{showDeleted ? "← Back to products" : `Deleted (${gone})`}</button>}
        <button onClick={() => { setEdit(blank()); setIsNew(true); }} className="ml-auto inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#ff6b4a] px-4 text-sm font-extrabold text-white"><Plus size={16} /> Add product</button>
      </Toolbar>
      <p className="mb-4 text-sm font-semibold text-[#10201f]/65">Products you add or edit here appear on the website straight away (landing page, /shop and their own page).</p>
      {!prods.length && <div className={card}><Empty icon={Package} title="No products loaded" text="Connect the database, then add your first product." /></div>}
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {list.map((p) => (
          <div key={p.id} className={`${card} flex flex-col p-5 ${p.active ? "" : "opacity-65"}`}>
            <div className="mb-3 flex items-center gap-3">
              <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl text-3xl" style={{ background: p.bg }}>
                {p.image ? <img src={p.image} alt="" className="size-full object-cover" /> : p.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{p.title}</p>
                <div className="mt-1 flex flex-wrap gap-1.5"><Pill tone="#e4deff">{p.type}</Pill>{p.custom && <Pill tone="#c8f7e1">Added by you</Pill>}{p.featured && <Pill tone="#ffe45e">Featured</Pill>}{p.deleted ? <Pill tone="#ffe3cf">Deleted</Pill> : !p.active && <Pill tone="#ffe3cf">Hidden</Pill>}</div>
              </div>
              <b className="font-display text-xl">{p.price === 0 ? "Free" : money(p.price)}</b>
            </div>
            <p className="mb-3 line-clamp-2 text-sm font-semibold text-[#10201f]/65">{p.blurb}</p>
            <p className="mb-4 text-xs font-bold text-[#10201f]/50">{p.file ? `✓ File: ${p.file.name}` : p.downloadUrl ? "✓ Download link set" : "⚠ No download file yet"} · Sold on: {["Here", ...Object.keys(p.sold).map((k) => ({ etsy: "Etsy", gumroad: "Gumroad", tpt: "TpT" }[k] ?? k))].join(", ")}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {p.deleted ? (
                <button onClick={() => restore(p)} className="min-h-9 cursor-pointer rounded-lg bg-[#10201f] px-4 text-sm font-extrabold text-white">Restore</button>
              ) : <>
              <button onClick={() => openEdit(p)} className="min-h-9 cursor-pointer rounded-lg bg-[#10201f] px-4 text-sm font-extrabold text-white">Edit</button>
              <button onClick={() => toggle(p)} className="min-h-9 cursor-pointer rounded-lg border border-[#10201f]/20 px-3 text-sm font-bold">{p.active ? "Hide" : "Show"}</button>
              <a href={`/shop/${p.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center rounded-lg border border-[#10201f]/20 px-3 text-sm font-bold no-underline">View ↗</a>
              <button onClick={() => remove(p)} aria-label={`Delete ${p.title}`} className="ml-auto grid size-9 cursor-pointer place-items-center rounded-lg border border-[#c2410c]/40 text-[#c2410c]"><Trash2 size={15} /></button>
              </>}
            </div>
          </div>
        ))}
      </div>
      {edit && <ProductEditor p={edit} isNew={isNew} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); reload(); flash(isNew ? "Product added" : "Saved"); }} />}
    </div>
  );
}

function L({ t, children, hint }: { t: string; children: ReactNode; hint?: string }) {
  return (
    <label className="grid gap-1 text-xs font-extrabold">{t}{children}{hint && <span className="font-semibold text-[#10201f]/50">{hint}</span>}</label>
  );
}
function H({ children }: { children: ReactNode }) {
  return <h3 className="mt-2 border-b border-[#10201f]/10 pb-1 text-sm font-extrabold tracking-wide uppercase">{children}</h3>;
}

/** Shrink big photos in the browser (max 1200px) so uploads stay small and fast. */
async function prepareImage(file: File): Promise<File> {
  if (file.type === "image/gif" || !file.type.startsWith("image/")) return file;
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) return file;
  const scale = Math.min(1, 1200 / Math.max(bmp.width, bmp.height));
  if (scale === 1 && file.size < 900_000) return file;
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const png = file.type === "image/png";
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, png ? "image/png" : "image/jpeg", 0.86));
  return blob ? new File([blob], file.name.replace(/\.\w+$/, png ? ".png" : ".jpg"), { type: blob.type }) : file;
}

function ImageUpload({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [drag, setDrag] = useState(false);

  async function send(f: File | undefined) {
    if (!f) return;
    if (!f.type.startsWith("image/")) return setMsg("Please choose an image file.");
    setBusy(true);
    setMsg("");
    try {
      const small = await prepareImage(f);
      const fd = new FormData();
      fd.append("file", small);
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Upload failed.");
      onChange(j.url);
    } catch (x) {
      setMsg(x instanceof Error ? x.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-2">
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); send(e.dataTransfer.files?.[0]); }}
        className={`flex items-center gap-4 rounded-xl border-2 border-dashed p-3 transition ${drag ? "border-[#7a5af5] bg-[#7a5af5]/10" : "border-[#10201f]/25 bg-white"}`}
      >
        <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#fdf8ee]">
          {value ? <img src={value} alt="Cover preview" className="size-full object-cover" /> : <ImagePlus size={26} className="opacity-40" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">{busy ? "Uploading…" : value ? "Cover image added" : "Drag an image here"}</p>
          <p className="text-xs font-semibold text-[#10201f]/55">JPG, PNG, WebP or GIF · up to 2 MB · large photos are resized for you</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#10201f] px-3 text-sm font-extrabold text-white">
              <Upload size={14} /> {value ? "Replace" : "Choose file"}
              <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={(e) => { send(e.target.files?.[0]); e.target.value = ""; }} />
            </label>
            {value && <button type="button" onClick={() => onChange("")} className="min-h-9 cursor-pointer rounded-lg border border-[#c2410c]/40 px-3 text-sm font-bold text-[#c2410c]">Remove</button>}
          </div>
        </div>
      </div>
      {msg && <p role="alert" className="text-sm font-bold text-[#c2410c]">{msg}</p>}
    </div>
  );
}

const size = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

function FileUpload({ value, onChange }: { value: Prod["file"]; onChange: (f: Prod["file"]) => void }) {
  const [pct, setPct] = useState<number | null>(null);
  const [msg, setMsg] = useState("");
  const [drag, setDrag] = useState(false);

  // While the editor is open, a PDF dropped outside the box must not make the browser navigate away from the admin.
  useEffect(() => {
    const stop = (e: DragEvent) => { if (e.dataTransfer?.types.includes("Files")) e.preventDefault(); };
    window.addEventListener("dragover", stop);
    window.addEventListener("drop", stop);
    return () => { window.removeEventListener("dragover", stop); window.removeEventListener("drop", stop); };
  }, []);

  async function send(f: File | undefined) {
    if (!f) return;
    if (!/\.(pdf|zip)$/i.test(f.name) && !/pdf|zip/.test(f.type)) return setMsg("Please drop a PDF or ZIP file.");
    if (f.size > 25 * 1024 * 1024) return setMsg(`That file is ${size(f.size)}. The limit is 25 MB.`);
    setMsg("");
    setPct(0);
    // Hosting limits one request to about 4.5 MB, so the file goes up in 3 MB pieces.
    const PIECE = 3 * 1024 * 1024, parts = Math.max(1, Math.ceil(f.size / PIECE)), uploadId = crypto.randomUUID();
    try {
      for (let part = 0; part < parts; part++) {
        const fd = new FormData();
        fd.append("file", f.slice(part * PIECE, (part + 1) * PIECE), f.name);
        fd.append("name", f.name);
        fd.append("uploadId", uploadId);
        fd.append("part", String(part));
        fd.append("parts", String(parts));
        const r = await fetch("/api/admin/upload-file", { method: "POST", body: fd });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.error || "Upload failed.");
        if (j.file) onChange(j.file);
        else setPct(Math.round(((part + 1) / parts) * 100));
      }
    } catch (x) {
      setMsg(x instanceof TypeError ? "Upload failed. Check your connection." : x instanceof Error ? x.message : "Upload failed.");
    } finally {
      setPct(null);
    }
  }

  const input = (
    <input type="file" accept="application/pdf,application/zip,.pdf,.zip" className="sr-only" onChange={(e) => { send(e.target.files?.[0]); e.target.value = ""; }} />
  );

  return (
    <div className="grid gap-3">
      {/* drop zone */}
      <label
        onDragEnter={(e) => { e.preventDefault(); setDrag(true); }}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDrag(false); }}
        onDrop={(e) => { e.preventDefault(); setDrag(false); send(e.dataTransfer.files?.[0]); }}
        className={`grid cursor-pointer place-items-center gap-1 rounded-2xl border-2 border-dashed px-4 text-center transition ${value ? "py-4" : "py-9"} ${drag ? "scale-[1.01] border-[#7a5af5] bg-[#7a5af5]/10" : "border-[#10201f]/30 bg-white hover:border-[#7a5af5]/60 hover:bg-[#fdf8ee]"}`}
      >
        <span className={`grid place-items-center rounded-full bg-[#ede9ff] text-[#7a5af5] transition ${value ? "size-9" : "size-14"} ${drag ? "scale-110" : ""}`}><Upload size={value ? 16 : 24} /></span>
        {pct !== null ? (
          <>
            <span className="text-sm font-extrabold">Uploading… {pct}%</span>
            <span className="h-2 w-full max-w-[260px] overflow-hidden rounded-full bg-[#10201f]/10"><span className="block h-full rounded-full bg-[#7a5af5] transition-[width]" style={{ width: `${pct}%` }} /></span>
          </>
        ) : (
          <>
            <span className="text-sm font-extrabold">{drag ? "Drop it here" : value ? "Drop a new file to replace it" : "Drag & drop your PDF here"}</span>
            <span className="text-xs font-semibold text-[#10201f]/55">or <span className="font-extrabold text-[#7a5af5] underline">browse your computer</span> · PDF or ZIP · up to 25 MB</span>
          </>
        )}
        {input}
      </label>

      {/* file details */}
      {value && (
        <div className="rounded-2xl border border-[#18a57b]/40 bg-[#effbf5] p-4">
          <div className="flex items-start gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white"><FileText size={22} className="text-[#18a57b]" /></span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-sm font-extrabold"><CheckCircle2 size={15} className="shrink-0 text-[#18a57b]" /><span className="truncate">{value.name}</span></p>
              <p className="text-xs font-semibold text-[#10201f]/60">Uploaded and private. Buyers get a secure link after paying.</p>
            </div>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-4">
            {[
              ["Type", (value.kind ?? (/\.zip$/i.test(value.name) ? "zip" : "pdf")).toUpperCase()],
              ["Size", size(value.size)],
              ["Pages", value.pages ? String(value.pages) : "—"],
              ["Uploaded", value.uploadedAt ? new Date(value.uploadedAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }) : "—"],
            ].map(([k, v]) => (
              <div key={k}><dt className="font-bold text-[#10201f]/50">{k}</dt><dd className="font-extrabold">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={`/api/admin/file?id=${value.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#10201f] px-3 text-sm font-extrabold text-white no-underline">Preview ↗</a>
            <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#10201f]/25 bg-white px-3 text-sm font-bold">Replace{input}</label>
            <button type="button" onClick={() => onChange(null)} className="min-h-9 cursor-pointer rounded-lg border border-[#c2410c]/40 bg-white px-3 text-sm font-bold text-[#c2410c]">Remove</button>
          </div>
        </div>
      )}
      {msg && <p role="alert" className="text-sm font-bold text-[#c2410c]">{msg}</p>}
    </div>
  );
}

function ProductEditor({ p: init, isNew, onClose, onSaved }: { p: Prod; isNew: boolean; onClose: () => void; onSaved: () => void }) {
  const [p, setP] = useState<Prod>(init);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (patch: Partial<Prod>) => setP((x) => ({ ...x, ...patch }));
  const det = p.details!;
  const setDet = (patch: Partial<NonNullable<Prod["details"]>>) => set({ details: { ...det, ...patch } });
  const isSeed = seed.some((x) => x.id === p.id);

  async function save(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const payload = {
      title: p.title, price: p.type === "Bundle" ? BUNDLE_PRICE : p.price, type: p.type, blurb: p.blurb, emoji: p.emoji, bg: p.bg, pages: p.pages, format: p.format,
      badge: p.badge ?? "", image: p.image ?? "", featured: !!p.featured, active: p.active, downloadUrl: p.downloadUrl ?? "", file: p.file ?? null,
      sold: { etsy: p.sold.etsy ?? "", gumroad: p.sold.gumroad ?? "", payhip: p.sold.payhip ?? "", tpt: p.sold.tpt ?? "" },
      details: det,
    };
    try {
      const r = await fetch("/api/admin/products", { method: isNew ? "POST" : "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(isNew ? payload : { id: p.id, ...payload }) });
      if (!r.ok) throw new Error((await r.json()).error || "Could not save.");
      onSaved();
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Could not save.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-label={isNew ? "Add product" : "Edit product"}>
      <form onSubmit={save} className="relative flex h-full w-full flex-col bg-[#f6f3ea]">
        <header className="border-b border-[#10201f]/10 bg-white px-5 py-4 sm:px-8">
          <div className="mx-auto flex w-full max-w-[1180px] items-center gap-3">
            <h2 className="text-xl sm:text-2xl">{isNew ? "Add a product" : "Edit product"}</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="ml-auto grid size-9 cursor-pointer place-items-center rounded-lg border border-[#10201f]/20 transition hover:bg-[#f6f3ea]"><X size={16} /></button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
          <div className="mx-auto grid w-full max-w-[1180px] gap-6 lg:grid-cols-2 lg:items-start">
            {/* Left column: Preview, Basics, Cover */}
            <div className="grid content-start gap-4">
              {/* live cover preview */}
              <div className="flex items-center gap-4 rounded-2xl border border-[#10201f]/15 bg-white p-4">
                <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl border-2 border-[#10201f] text-4xl" style={{ background: p.bg }}>{p.image ? <img src={p.image} alt="" className="size-full object-cover" /> : p.emoji}</span>
                <div className="min-w-0"><p className="truncate font-display text-lg">{p.title || "Product title"}</p><p className="text-sm font-bold text-[#10201f]/60">{p.type} · {money(p.type === "Bundle" ? BUNDLE_PRICE : Number(p.price) || 0)}</p></div>
              </div>

              <H>Basics</H>
              <L t="Title"><input required value={p.title} onChange={(e) => set({ title: e.target.value })} className={field} /></L>
              <div className="grid grid-cols-2 gap-3">
                <L t="Type"><select value={p.type} onChange={(e) => set({ type: e.target.value as Prod["type"] })} className={field}><option>eBook</option><option>Printable</option><option>Token Economy</option><option>Bundle</option></select></L>
                <L t="Price (USD)" hint="0 = free download"><input type="number" step="0.01" min="0" required readOnly={p.type === "Bundle"} value={p.type === "Bundle" ? BUNDLE_PRICE : p.price} onChange={(e) => set({ price: Number(e.target.value) })} className={field} /></L>
              </div>
              <L t="Short description" hint="Shown on the product card."><textarea rows={2} value={p.blurb} onChange={(e) => set({ blurb: e.target.value })} className={`${field} py-2`} /></L>
              <div className="grid grid-cols-2 gap-3">
                <L t="Pages / size" hint="e.g. 24 pages"><input value={p.pages} onChange={(e) => set({ pages: e.target.value })} className={field} /></L>
                <L t="Format" hint="e.g. PDF · Print at home"><input value={p.format} onChange={(e) => set({ format: e.target.value })} className={field} /></L>
              </div>
              <div className="flex flex-wrap items-center gap-5 text-sm font-bold">
                <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={p.active} onChange={(e) => set({ active: e.target.checked })} className="size-4" /> Visible in the shop</label>
                <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={!!p.featured} onChange={(e) => set({ featured: e.target.checked })} className="size-4" /> Featured (big card on top)</label>
              </div>
              <L t="Badge (optional)" hint='e.g. "Best seller" or "Save 30%"'><input maxLength={24} value={p.badge ?? ""} onChange={(e) => set({ badge: e.target.value })} className={field} /></L>

              <H>Cover</H>
              <div className="grid gap-1"><span className="text-xs font-extrabold">Cover image</span><ImageUpload value={p.image ?? ""} onChange={(u) => set({ image: u })} /><span className="text-xs font-semibold text-[#10201f]/50">Optional. Without one, the emoji and colour below make the cover.</span></div>
              <div className="grid grid-cols-[100px_1fr] gap-3">
                <L t="Emoji"><input value={p.emoji} maxLength={8} onChange={(e) => set({ emoji: e.target.value })} className={field} /></L>
                <L t="Colour"><div className="flex gap-2"><input type="color" value={/^#[0-9a-f]{6}$/i.test(p.bg) ? p.bg : "#fdeeb4"} onChange={(e) => set({ bg: e.target.value })} className="h-10 w-12 cursor-pointer rounded-lg border border-[#10201f]/25" /><input value={p.bg} onChange={(e) => set({ bg: e.target.value })} className={field} /></div></L>
              </div>
            </div>

            {/* Right column: Store links, Delivery, Product page */}
            <div className="grid content-start gap-4">
              <H>Where it is sold</H>
              <p className="text-xs font-semibold text-[#10201f]/60">Buying on this site with PayPal is always on. Add store links to also offer Etsy, Gumroad, Payhip or TpT (leave blank to hide).</p>
              {(["etsy", "gumroad", "payhip", "tpt"] as const).map((k) => (
                <L key={k} t={{ etsy: "Etsy listing link", gumroad: "Gumroad link", payhip: "Payhip link", tpt: "Teachers Pay Teachers link" }[k]}><input placeholder="https://…" value={p.sold[k] ?? ""} onChange={(e) => set({ sold: { ...p.sold, [k]: e.target.value } })} className={field} /></L>
              ))}

              <H>Delivery</H>
              <div className="grid gap-1"><span className="text-xs font-extrabold">Download file</span><FileUpload value={p.file ?? null} onChange={(f) => set({ file: f, ...(f?.pages && (!p.pages || /^\d+ pages?$/.test(p.pages)) ? { pages: `${f.pages} page${f.pages === 1 ? "" : "s"}` } : {}) })} />
                <span className="text-xs font-semibold text-[#10201f]/50">Buyers receive a secure link by email and on screen after paying. Links expire after 30 days and work up to 10 times.</span></div>
              <L t="Or an external download link" hint="Only used when no file is uploaded above. Must start with https://"><input placeholder="https://…" value={p.downloadUrl ?? ""} onChange={(e) => set({ downloadUrl: e.target.value })} className={field} /></L>

              <H>Product page</H>
              <L t="Long description"><textarea rows={4} value={det.description} onChange={(e) => setDet({ description: e.target.value })} className={`${field} py-2`} /></L>
              <L t="What's included" hint="One item per line."><textarea rows={4} value={det.includes.join("\n")} onChange={(e) => setDet({ includes: e.target.value.split("\n") })} className={`${field} py-2`} /></L>
              <L t="Who it's for" hint="One per line."><textarea rows={3} value={det.forWho.join("\n")} onChange={(e) => setDet({ forWho: e.target.value.split("\n") })} className={`${field} py-2`} /></L>
              <L t="Preview labels" hint="Four short labels, one per line (shown under the gallery)."><textarea rows={4} value={det.previews.join("\n")} onChange={(e) => setDet({ previews: e.target.value.split("\n") })} className={`${field} py-2`} /></L>
              <L t="FAQ" hint='One per line as "Question | Answer".'><textarea rows={4} value={det.faq.map((f) => `${f.q} | ${f.a}`).join("\n")} onChange={(e) => setDet({ faq: e.target.value.split("\n").map((l) => { const [q, ...a] = l.split("|"); return { q: q.trim(), a: a.join("|").trim() }; }) })} className={`${field} py-2`} /></L>
              {isSeed && <p className="text-xs font-semibold text-[#10201f]/50">This is a built-in product: your changes are saved on top of it.</p>}
            </div>
          </div>
        </div>

        <footer className="border-t border-[#10201f]/10 bg-white px-5 py-4 sm:px-8">
          <div className="mx-auto flex w-full max-w-[1180px] items-center gap-3">
          {err && <p role="alert" className="mr-auto text-sm font-bold text-[#c2410c]">{err}</p>}
          <button type="button" onClick={onClose} className="ml-auto min-h-10 cursor-pointer rounded-lg border border-[#10201f]/20 px-4 text-sm font-bold">Cancel</button>
          <button disabled={busy} className="min-h-10 cursor-pointer rounded-lg bg-[#ff6b4a] px-6 text-sm font-extrabold text-white disabled:opacity-60">{busy ? "Saving…" : isNew ? "Add product" : "Save changes"}</button>
          </div>
        </footer>
      </form>
    </div>
  );
}

function Subscribers({ rows, reload, flash }: { rows: Row[]; reload: () => Promise<void>; flash: (m: string) => void }) {
  const [q, setQ] = useState("");
  const list = rows.filter((x) => x.email.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <Toolbar q={q} setQ={setQ}>
        <button onClick={() => csv("subscribers.csv", [["Email", "Source", "Joined"], ...list.map((x) => [x.email, x.source, fmt(x.createdAt)])])} className="ml-auto inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#10201f]/20 bg-white px-3 text-sm font-bold"><Download size={15} /> Export CSV</button>
      </Toolbar>
      <div className={`${card} overflow-x-auto`}>
        {!list.length ? <Empty icon={Users} title="No subscribers" text="People who join from the footer appear here." /> : (
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-[#fdf8ee] text-xs tracking-wide uppercase"><tr>{["Email", "Source", "Joined", ""].map((h) => <th key={h} className="px-4 py-3 font-extrabold">{h}</th>)}</tr></thead>
            <tbody>{list.map((x) => <tr key={x._id} className="border-t border-[#10201f]/10"><td className="px-4 py-3 font-bold">{x.email}</td><td className="px-4 py-3">{x.source}</td><td className="px-4 py-3">{fmt(x.createdAt)}</td><td className="px-4 py-3 text-right"><button aria-label={`Remove ${x.email}`} onClick={async () => { if (!confirm(`Remove ${x.email}?`)) return; await fetch(`/api/admin/subscribers?id=${x._id}`, { method: "DELETE" }); await reload(); flash("Removed"); }} className="cursor-pointer text-[#c2410c]"><Trash2 size={15} /></button></td></tr>)}</tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function PayPalTest({ configured }: { configured: boolean }) {
  const [state, setState] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true);
    setState(null);
    try {
      const r = await fetch("/api/admin/paypal-test", { method: "POST" });
      const j = await r.json();
      setState(r.ok ? { ok: true, text: `Connected to PayPal (${j.mode}). Your keys work.` } : { ok: false, text: j.error || "PayPal rejected the keys." });
    } catch {
      setState({ ok: false, text: "Could not reach the server." });
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">
      <button onClick={run} disabled={busy || !configured} className="min-h-9 cursor-pointer rounded-lg bg-[#10201f] px-4 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50">{busy ? "Testing…" : "Test PayPal connection"}</button>
      {!configured && <span className="text-xs font-semibold text-[#10201f]/55">Add the keys to .env.local and restart first.</span>}
      {state && <span role="status" className={`text-sm font-bold ${state.ok ? "text-[#18a57b]" : "text-[#c2410c]"}`}>{state.text}</span>}
    </div>
  );
}

function SettingsTab({ status }: { status: Status | null }) {
  const items = [
    { ok: status?.database, name: "MongoDB Atlas", env: "MONGODB_URI", help: "Atlas → Connect → Drivers. Also add your IP under Network Access." },
    { ok: status?.paypal, name: `PayPal checkout (${status?.paypalMode ?? "sandbox"})`, env: "NEXT_PUBLIC_PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_ENV", help: "developer.paypal.com → Apps & Credentials. Use sandbox keys until you have tested." },
    { ok: status?.email, name: "Email notifications (Resend)", env: "RESEND_API_KEY, EMAIL_FROM, NOTIFY_EMAIL", help: "resend.com → API Keys. Verify your domain, then set EMAIL_FROM to an address on it." },
  ];
  return (
    <div className="grid max-w-[860px] gap-4">
      <p className="text-sm font-semibold text-[#10201f]/65">Settings live in <code className="rounded bg-white px-1.5 py-0.5">frontend/.env.local</code>. Edit that file and restart the server to change them.</p>
      {items.map((i) => (
        <section key={i.name} className={`${card} p-5`}>
          <div className="mb-1 flex items-center gap-3">
            {i.ok ? <CheckCircle2 className="text-[#18a57b]" /> : <CircleAlert className="text-[#ef7d4f]" />}
            <h2 className="text-lg">{i.name}</h2>
            <Pill tone={i.ok ? "#c8f7e1" : "#ffe3cf"}>{i.ok ? "Connected" : "Not set"}</Pill>
          </div>
          <p className="text-sm font-semibold text-[#10201f]/70">{i.help}</p>
          <p className="mt-2 text-xs font-bold text-[#10201f]/50">Variables: <code>{i.env}</code></p>
          {i.name.startsWith("PayPal") && <PayPalTest configured={!!status?.paypal} />}
        </section>
      ))}
      <section className={`${card} p-5`}>
        <h2 className="mb-1 text-lg">Admin login</h2>
        <p className="text-sm font-semibold text-[#10201f]/70">One shared admin account. Change the username or password with <code>ADMIN_USERNAME</code> and <code>ADMIN_PASSWORD</code>. Sessions last 12 hours.</p>
      </section>
    </div>
  );
}
