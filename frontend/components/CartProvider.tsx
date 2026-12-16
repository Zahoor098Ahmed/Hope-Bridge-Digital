"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ShoppingBag, X, Trash2, ArrowUpRight } from "lucide-react";
import { money, platforms, products, type Platform, type Product } from "@/lib/products";
import Link from "next/link";

type Line = { id: string; platform: Platform };
type Ctx = {
  catalog: Product[];
  loaded: boolean;
  lines: Line[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string, platform: Platform) => void;
  remove: (id: string, platform: Platform) => void;
  clear: () => void;
  has: (id: string, platform: Platform) => boolean;
};

const CartContext = createContext<Ctx | null>(null);
const KEY = "hb-cart";

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

/** The live version of a product (admin edits applied). `hidden` once the catalogue loaded and it is gone. */
export function useLiveProduct(p: Product): Product & { hidden: boolean } {
  const { catalog, loaded } = useCart();
  const o = catalog.find((x) => x.id === p.id);
  return { ...(o ?? p), hidden: loaded && !o };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<Product[]>(products);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const run = () => fetch("/api/products", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setCatalog(d.products as Product[]); })
      .catch(() => {})
      .finally(() => setLoaded(true));
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const h = idle ? idle(run, { timeout: 2500 }) : window.setTimeout(run, 1200);
    return () => (idle ? (window as unknown as { cancelIdleCallback: (n: number) => void }).cancelIdleCallback(h) : window.clearTimeout(h));
  }, []);
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]") as Line[];
      setLines(raw.filter((l) => typeof l.id === "string" && l.platform in platforms));
    } catch {}
    setReady(true);
  }, []);
  // a product that became free is no longer something to pay for
  useEffect(() => {
    if (loaded && ready) setLines((ls) => ls.filter((l) => catalog.find((p) => p.id === l.id)?.price !== 0));
  }, [catalog, loaded, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const has = useCallback((id: string, platform: Platform) => lines.some((l) => l.id === id && l.platform === platform), [lines]);
  const add = useCallback((id: string, platform: Platform) => setLines((ls) => (ls.some((l) => l.id === id && l.platform === platform) ? ls : [...ls, { id, platform }])), []);
  const remove = useCallback((id: string, platform: Platform) => setLines((ls) => ls.filter((l) => !(l.id === id && l.platform === platform))), []);
  const clear = useCallback(() => setLines([]), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const value = useMemo(() => ({ catalog, loaded, lines, count: lines.length, open, setOpen, add, remove, clear, has }), [catalog, loaded, lines, open, add, remove, clear, has]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function CartButton({ onDark, className = "" }: { onDark?: boolean; className?: string }) {
  const { count, setOpen } = useCart();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
      className={`relative grid size-10 cursor-pointer place-items-center rounded-full border transition duration-200 ${
        onDark ? "border-white/40 bg-white/15 text-white backdrop-blur-sm hover:border-white hover:bg-white/25" : "border-line bg-surface/90 text-ink-soft hover:border-ink/25 hover:text-ink"
      } ${className}`}
    >
      <ShoppingBag size={17} aria-hidden="true" />
      {count > 0 && (
        <span key={count} className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full border-2 border-[#10201f] bg-[#ff6b4a] text-[0.65rem] font-extrabold text-white motion-safe:animate-[ae-pop_.4s_ease-out]">
          {count}
        </span>
      )}
    </button>
  );
}

function CartDrawer() {
  const { lines, open, setOpen, remove, clear, catalog } = useCart();
  const items = lines.map((l) => ({ ...l, p: catalog.find((x) => x.id === l.id) as Product })).filter((l) => l.p);
  const direct = items.filter((i) => i.platform === "direct");
  const directTotal = direct.reduce((s, l) => s + l.p.price, 0);
  const total = items.reduce((s, l) => s + l.p.price, 0);
  const groups = (Object.keys(platforms) as Platform[]).map((k) => ({ k, rows: items.filter((i) => i.platform === k) })).filter((g) => g.rows.length);

  return (
    <div aria-hidden={!open} className={`fixed inset-0 z-[200] ${open ? "" : "pointer-events-none"}`}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-[#10201f]/45 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-label="Your cart"
        className={`hb-cart absolute top-0 right-0 flex h-full w-full max-w-[440px] min-w-0 overflow-hidden flex-col border-l-2 border-[#10201f] bg-[#fffdf5] text-[#10201f] shadow-[-8px_0_0_rgba(16,32,31,0.15)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="hb-cart-head flex items-center justify-between border-b-2 border-[#10201f] bg-[#fdeeb4] px-5 py-4">
          <h2 className="font-display text-2xl">Your cart</h2>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close cart" className="hb-cart-btn grid size-10 cursor-pointer place-items-center rounded-full border-2 border-[#10201f] bg-white transition hover:rotate-90">
            <X size={18} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-5 pr-6">
          {!items.length ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <div className="mb-3 text-6xl motion-safe:animate-sway">🛍️</div>
                <p className="font-display text-xl">Your cart is empty</p>
                <p className="mt-1 text-sm font-semibold text-[#1b3b3f]">Add an eBook or printable and it will show up here.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
              {groups.map(({ k, rows }) => (
                <section key={k} className="min-w-0">
                  <h3 className="mb-2 flex items-center gap-2 text-xs font-extrabold tracking-[0.16em] uppercase">
                    <span className="size-3 rounded-full border-2 border-[#10201f]" style={{ background: platforms[k].color }} /> {platforms[k].name}
                  </h3>
                  <ul className="grid grid-cols-[minmax(0,1fr)] gap-3">
                    {rows.map(({ p, platform }) => (
                      <li key={p.id + platform} className="hb-cart-row flex items-center gap-3 rounded-2xl border-2 border-[#10201f] p-3 shadow-[3px_3px_0_#10201f]" style={{ background: p.bg, ["--row" as string]: p.bg }}>
                        <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl border-2 border-[#10201f] bg-white text-2xl">
                          {p.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.image} alt="" loading="eager" decoding="async" className="absolute inset-0 size-full object-cover" />
                          ) : p.emoji}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-[1.02rem] leading-tight">{p.title}</span>
                          <span className="text-xs font-bold text-[#1b3b3f]">{p.type} · {money(p.price)}</span>
                        </span>
                        <button type="button" onClick={() => remove(p.id, platform)} aria-label={`Remove ${p.title}`} className="hb-cart-btn grid size-8 cursor-pointer place-items-center rounded-full border-2 border-[#10201f] bg-white transition hover:bg-[#ff6b4a] hover:text-white">
                          <Trash2 size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                  {k !== "direct" && (
                  <a
                    href={platforms[k].storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#10201f] px-4 text-sm font-extrabold shadow-[3px_3px_0_#10201f] transition hover:-translate-y-0.5"
                    style={{ background: platforms[k].color, color: platforms[k].ink }}
                  >
                    Checkout on {platforms[k].name} · {money(rows.reduce((s, r) => s + r.p.price, 0))}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>

        {!!items.length && (
          <footer className="hb-cart-foot border-t-2 border-[#10201f] bg-white p-5">
            <div className="mb-2 flex items-center justify-between font-display text-xl">
              <span>Total</span>
              <span>{money(total)}</span>
            </div>
            {direct.length > 0 ? (
              <>
                <p className="mb-3 text-xs font-semibold text-[#1b3b3f]">
                  Pay securely with PayPal and download straight away.{direct.length < items.length && ` The ${money(directTotal)} for our own store is paid on the next page; the rest check out on their stores above.`}
                </p>
                <Link
                  href="/checkout"
                  onClick={() => setOpen(false)}
                  className="mb-3 flex min-h-13 w-full items-center justify-center gap-2 rounded-full border-2 border-[#10201f] bg-[#ff6b4a] px-6 text-lg font-extrabold text-white no-underline shadow-[4px_4px_0_#10201f] transition hover:-translate-y-0.5"
                >
                  Checkout · {money(directTotal)} <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </>
            ) : (
              <p className="mb-3 text-xs font-semibold text-[#1b3b3f]">These items check out on their own store. Use the buttons above.</p>
            )}
            <button type="button" onClick={clear} className="cursor-pointer text-sm font-bold underline underline-offset-4">
              Clear cart
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
