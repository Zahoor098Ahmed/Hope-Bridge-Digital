"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { AlertTriangle, ArrowLeft, Check, Download, Lock, ShieldCheck, Trash2, Zap } from "lucide-react";
import { money, platforms, type Platform, type Product } from "@/lib/products";
import { useCart } from "./CartProvider";
import { PayPalCheckout } from "./PayPalCheckout";

const BUYER_KEY = "hb-buyer";
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const input = "w-full min-h-12 rounded-xl border-2 border-[#10201f] bg-white px-4 pr-11 text-base font-semibold text-[#10201f] outline-none transition placeholder:font-medium placeholder:text-[#10201f]/40 focus:shadow-[3px_3px_0_#10201f] aria-[invalid=true]:border-[#c2410c]";

function Thumb({ p, size = "size-14" }: { p: Product; size?: string }) {
  return (
    <span className={`relative grid ${size} shrink-0 place-items-center overflow-hidden rounded-xl border-2 border-[#10201f] text-2xl`} style={{ background: p.bg }}>
      {p.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt="" loading="eager" decoding="async" className="absolute inset-0 size-full object-cover" />
      ) : p.emoji}
    </span>
  );
}

function Step({ n, title, done, children }: { n: number; title: string; done?: boolean; children: ReactNode }) {
  return (
    <section aria-labelledby={`step-${n}`} className="rounded-[28px] border-2 border-[#10201f] bg-white p-5 shadow-[6px_6px_0_#10201f] sm:p-7">
      <h2 id={`step-${n}`} className="mb-5 flex items-center gap-3 font-display text-2xl sm:text-[1.7rem]">
        <span className={`grid size-9 shrink-0 place-items-center rounded-full border-2 border-[#10201f] text-base ${done ? "bg-[#7dffd0]" : "bg-[#ffe45e]"}`}>{done ? <Check size={18} strokeWidth={3.5} /> : n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({ label, ok, error, children }: { label: string; ok: boolean; error: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-extrabold">
      {label}
      <span className="relative mt-1 block">
        {children}
        {ok && <Check size={18} strokeWidth={3.5} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#18a57b]" />}
      </span>
      {error && <span role="alert" className="mt-1 block text-xs font-extrabold text-[#c2410c]">{error}</span>}
    </label>
  );
}

export function CheckoutView() {
  const { lines, catalog, remove, clear } = useCart();
  const router = useRouter();
  const [paying, setPaying] = useState(false);
  const [f, setF] = useState({ name: "", email: "", email2: "" });
  const [agree, setAgree] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [tried, setTried] = useState(false);

  // Remember the buyer's name and email on this device (never card details).
  useEffect(() => {
    try {
      const b = JSON.parse(localStorage.getItem(BUYER_KEY) || "null") as { name?: string; email?: string } | null;
      if (b) setF((x) => ({ ...x, name: b.name ?? "", email: b.email ?? "", email2: b.email ?? "" }));
    } catch {}
  }, []);
  useEffect(() => {
    if (f.name || f.email) localStorage.setItem(BUYER_KEY, JSON.stringify({ name: f.name, email: f.email }));
  }, [f.name, f.email]);

  const rows = lines.map((l) => ({ ...l, p: catalog.find((x) => x.id === l.id) as Product })).filter((l) => l.p);
  const direct = rows.filter((r) => r.platform === "direct");
  const other = (Object.keys(platforms) as Platform[]).filter((k) => k !== "direct").map((k) => ({ k, rows: rows.filter((r) => r.platform === k) })).filter((g) => g.rows.length);
  const ids = [...new Set(direct.map((r) => r.id))];
  const total = direct.reduce((s, r) => s + r.p.price, 0);

  // A "complete set" already contains every single book that shares its prefix.
  const dupes = direct.flatMap((b) => {
    const m = b.id.match(/^(.*)-complete-set$/);
    return m ? direct.filter((r) => r.id !== b.id && r.id.startsWith(m[1] + "-")).map((r) => ({ bundle: b.p.title, row: r })) : [];
  });
  const dupeSave = dupes.reduce((s, d) => s + d.row.p.price, 0);

  const errs = {
    name: f.name.trim().length < 2 ? "Please enter your name." : "",
    email: !emailOk(f.email.trim()) ? "Enter a valid email address." : "",
    email2: f.email.trim().toLowerCase() !== f.email2.trim().toLowerCase() || !f.email2 ? "The two emails don't match." : "",
    agree: agree ? "" : "Please tick the box to continue.",
  };
  const valid = !Object.values(errs).some(Boolean);
  const showErr = (k: keyof typeof errs) => (tried || touched[k] ? errs[k] : "");
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));
  const validate = () => { setTried(true); return valid; };

  if (!direct.length) {
    return (
      <div className="mx-auto max-w-[560px] rounded-[28px] border-2 border-[#10201f] bg-white p-8 text-center shadow-[6px_6px_0_#10201f]">
        <div className="mb-3 text-6xl motion-safe:animate-sway">🛍️</div>
        <h2 className="font-display text-3xl">{rows.length ? "Nothing to pay for here" : "Your cart is empty"}</h2>
        <p className="mt-2 font-semibold text-ink-soft">
          {rows.length ? "Everything in your cart checks out on another store. Use the store buttons in your cart." : "Add an eBook or printable and come back to check out."}
        </p>
        <Link href="/shop" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[#10201f] bg-[#ff6b4a] px-6 font-extrabold text-white no-underline shadow-[4px_4px_0_#10201f] transition hover:-translate-y-0.5">
          <ArrowLeft size={18} /> Back to the shop
        </Link>
      </div>
    );
  }

  const stage = !valid ? 2 : 3;
  const steps = ["Cart", "Your details", "Payment"];

  return (
    <div>
      <ol aria-label="Checkout progress" className="mx-auto mb-10 flex w-full max-w-[640px] items-center">
        {steps.map((s, i) => {
          const n = i + 1, done = n < stage, on = n === stage;
          return (
            <li key={s} aria-current={on ? "step" : undefined} className={`flex items-center ${i < steps.length - 1 ? "flex-1" : ""}`}>
              <span className="flex items-center gap-2.5">
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full border-2 border-[#10201f] font-display text-lg text-[#10201f] transition-all duration-500 ${
                    done ? "bg-[#7dffd0]" : on ? "scale-110 bg-[#ffe45e] shadow-[3px_3px_0_#10201f]" : "bg-white"
                  }`}
                >
                  {done ? <Check size={18} strokeWidth={3.5} /> : n}
                </span>
                <span className={`text-sm font-extrabold sm:text-base ${on ? "text-ink" : done ? "text-ink" : "text-muted"} ${on ? "" : "max-sm:hidden"}`}>{s}</span>
              </span>
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="relative mx-3 h-1.5 flex-1 overflow-hidden rounded-full bg-line sm:mx-4">
                  <span className={`absolute inset-y-0 left-0 rounded-full bg-[#18a57b] transition-all duration-700 ${n < stage ? "w-full" : "w-0"}`} />
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div className="order-2 grid gap-8 lg:order-1">
          <Step n={2} title="Your details" done={valid}>
            <form onSubmit={(e) => e.preventDefault()} noValidate className="grid gap-4" aria-label="Your details">
              <Field label="Full name" ok={!errs.name} error={showErr("name")}>
                <input className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} onBlur={() => touch("name")} autoComplete="name" placeholder="Jane Smith" aria-invalid={!!showErr("name")} required />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Email for your downloads" ok={!errs.email} error={showErr("email")}>
                  <input className={input} type="email" inputMode="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} onBlur={() => touch("email")} autoComplete="email" placeholder="you@example.com" aria-invalid={!!showErr("email")} required />
                </Field>
                <Field label="Confirm email" ok={!errs.email2} error={showErr("email2")}>
                  <input className={input} type="email" inputMode="email" value={f.email2} onChange={(e) => setF({ ...f, email2: e.target.value })} onBlur={() => touch("email2")} autoComplete="off" placeholder="Type it again" aria-invalid={!!showErr("email2")} required />
                </Field>
              </div>
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm font-semibold">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[#ff6b4a]" />
                  <span>I understand these are digital downloads for personal, home or classroom use, and I won&apos;t resell or share the files. I agree to the{" "}
                    <Link href="/terms" target="_blank" className="font-extrabold underline">terms</Link> and{" "}
                    <Link href="/refunds" target="_blank" className="font-extrabold underline">refund policy</Link>.</span>
                </label>
                {tried && errs.agree && <p role="alert" className="mt-1 text-xs font-extrabold text-[#c2410c]">{errs.agree}</p>}
              </div>
            </form>
          </Step>

          <Step n={3} title="Payment">
            <div className={paying ? "pointer-events-none opacity-60" : ""}>
              <PayPalCheckout
                ids={ids}
                buyer={{ name: f.name.trim(), email: f.email.trim().toLowerCase() }}
                validate={validate}
                onPaid={(d) => { setPaying(true); clear(); router.push(d.viewUrl); }}
              />
            </div>
            {paying && <p role="status" className="mt-3 text-sm font-extrabold">Payment received. Taking you to your downloads…</p>}
            {!valid && !paying && <p className="mt-4 text-xs font-bold text-ink-soft">Fill in your details above first. We&apos;ll check them when you press pay.</p>}
          </Step>
        </div>

        <aside aria-labelledby="sum" className="order-1 rounded-[28px] border-2 border-[#10201f] bg-[#fdeeb4] p-5 shadow-[6px_6px_0_#10201f] sm:p-6 lg:sticky lg:top-28 lg:order-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="sum" className="font-display text-2xl">Order summary</h2>
            <Link href="/shop" className="inline-flex items-center gap-1.5 text-xs font-extrabold underline underline-offset-4"><ArrowLeft size={13} /> Keep shopping</Link>
          </div>

          {dupes.length > 0 && (
            <div role="alert" className="mb-4 rounded-2xl border-2 border-[#10201f] bg-[#ffdcc7] p-3.5 text-sm font-semibold">
              <p className="flex items-start gap-2 font-extrabold"><AlertTriangle size={16} className="mt-0.5 shrink-0" /> You&apos;re paying twice for some books</p>
              <p className="mt-1">{dupes.length === 1 ? `${dupes[0].row.p.title} is` : `${dupes.length} single books are`} already inside {[...new Set(dupes.map((d) => d.bundle))].join(" and ")}.</p>
              <button type="button" onClick={() => dupes.forEach((d) => remove(d.row.p.id, "direct"))} className="mt-2 cursor-pointer rounded-full border-2 border-[#10201f] bg-white px-3.5 py-1.5 text-xs font-extrabold shadow-[2px_2px_0_#10201f] transition hover:-translate-y-0.5">
                Remove the extras and save {money(dupeSave)}
              </button>
            </div>
          )}

          <ul className="grid max-h-[340px] gap-2.5 overflow-y-auto pr-1">
            {direct.map(({ p, platform }) => (
              <li key={p.id + platform} className="flex items-center gap-3 rounded-2xl border-2 border-[#10201f] bg-white p-2.5">
                <Thumb p={p} />
                <span className="min-w-0 flex-1">
                  <Link href={`/shop/${p.id}`} className="block truncate font-display text-base leading-tight no-underline">{p.title}</Link>
                  <span className="flex items-center gap-1 text-xs font-bold text-[#0f7a5a]"><Download size={12} strokeWidth={3} /> {p.type} · instant</span>
                </span>
                <span className="font-display text-base">{money(p.price)}</span>
                <button type="button" onClick={() => remove(p.id, platform)} aria-label={`Remove ${p.title}`} className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-[#10201f] bg-white transition hover:bg-[#ff6b4a] hover:text-white">
                  <Trash2 size={13} />
                </button>
              </li>
            ))}
          </ul>

          <dl className="mt-4 grid gap-1.5 text-sm font-bold">
            <div className="flex justify-between"><dt>Items ({direct.length})</dt><dd>{money(total)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>Instant download</dd></div>
            <div className="flex justify-between"><dt>Tax</dt><dd>Included</dd></div>
            <div className="mt-1 flex justify-between border-t-2 border-[#10201f] pt-3 font-display text-2xl"><dt>Total</dt><dd>{money(total)}</dd></div>
          </dl>

          {other.length > 0 && (
            <p className="mt-4 rounded-xl border-2 border-dashed border-[#10201f]/40 p-3 text-xs font-semibold">
              Not included here: {other.map((g) => `${g.rows.map((r) => r.p.title).join(", ")} (${platforms[g.k].name})`).join("; ")}. Those check out on their own store.
            </p>
          )}

          <ul className="mt-5 grid gap-2.5 text-xs font-semibold">
            <li className="flex items-start gap-2"><Lock size={14} className="mt-0.5 shrink-0" /> Payments are processed by PayPal. We never see or store your card details.</li>
            <li className="flex items-start gap-2"><Zap size={14} className="mt-0.5 shrink-0" /> Download links appear right after paying and are emailed to you.</li>
            <li className="flex items-start gap-2"><ShieldCheck size={14} className="mt-0.5 shrink-0" /> Digital products, nothing is shipped. Problem? <Link href="/#contact" className="font-extrabold underline underline-offset-4">Contact us</Link>.</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
