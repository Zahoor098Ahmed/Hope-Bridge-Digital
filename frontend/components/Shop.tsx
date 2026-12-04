"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, ShoppingBag, ArrowUpRight } from "lucide-react";
import { money, platforms, platformsOf, type Platform, type Product, type ProductType } from "@/lib/products";
import { useCart, useLiveProduct } from "./CartProvider";
import { newSeed, shuffled } from "@/lib/shuffle";

const FILTERS: ("All" | ProductType)[] = ["All", "eBook", "Printable", "Bundle"];
const card = "border-2 border-[#10201f] text-[#10201f]";

export function PlatformPill({ p, active, onClick }: { p: Platform; active?: boolean; onClick?: () => void }) {
  const pl = platforms[p];
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-pressed={onClick ? active : undefined}
      title={pl.name}
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#10201f] px-2.5 py-0.5 text-[0.72rem] font-extrabold transition ${onClick ? "cursor-pointer hover:-translate-y-0.5" : ""} ${active === false ? "opacity-55" : ""}`}
      style={{ background: active === false ? "#fff" : pl.color, color: active === false ? "#10201f" : pl.ink }}
    >
      {pl.short}
    </Tag>
  );
}

/** A realistic book: spine hinge, page-edge stack, glossy sheen, slight 3D tilt and a soft ground shadow. */
export function Book({ src, bg, emoji, className = "", screen, eager }: { src?: string; bg: string; emoji?: string; className?: string; screen?: boolean; eager?: boolean }) {
  return (
    <div className={`relative ${screen && src ? "aspect-[16/10]" : src ? "aspect-[1263/893]" : "aspect-[3/4]"} ${className}`}>
      <span aria-hidden="true" className="absolute -bottom-[7%] left-[6%] h-[7%] w-[96%] rounded-[50%] bg-[#10201f]/30 blur-md transition-transform duration-500 group-hover:scale-x-105" />
      <div
        className="relative size-full rounded-[4px_9px_9px_4px] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] [transform-origin:left_center] [transform:perspective(1100px)_rotateY(-17deg)_rotateX(1.5deg)] group-hover:[transform:perspective(1100px)_rotateY(-6deg)_rotateX(0deg)_translateY(-4px)]"
        style={{ background: bg, boxShadow: screen ? "0 0 0 1px #0d0f12, 0 10px 16px rgba(16,32,31,0.3)" : "1px 1px 0 #f6f3ec, 2px 2px 0 #cfcabd, 3px 3px 0 #f6f3ec, 4px 4px 0 #cfcabd, 5px 5px 0 #f6f3ec, 6px 6px 0 #bdb8aa, 9px 10px 14px rgba(16,32,31,0.28)" }}
      >
        <div className={`absolute inset-0 overflow-hidden ${screen ? "rounded-[12px] border-[6px] border-[#1b1d22] bg-[#1b1d22]" : "rounded-[4px_9px_9px_4px]"}`}>
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img decoding="async" src={src} alt="" loading={eager ? "eager" : "lazy"} className={`absolute inset-0 size-full object-cover ${screen ? "rounded-[6px]" : ""}`} />
          ) : (
            <span className="absolute inset-0 grid place-items-center text-6xl">{emoji}</span>
          )}
          {!screen && <span aria-hidden="true" className="pointer-events-none absolute inset-0 [background:linear-gradient(90deg,rgba(0,0,0,0.34)_0,rgba(255,255,255,0.4)_2.2%,rgba(0,0,0,0.2)_3.8%,rgba(255,255,255,0.14)_6%,transparent_10%),linear-gradient(115deg,rgba(255,255,255,0.3),transparent_42%)]" />}
          {screen && <span aria-hidden="true" className="pointer-events-none absolute inset-0 [background:linear-gradient(115deg,rgba(255,255,255,0.22),transparent_38%)]" />}
        </div>
      </div>
    </div>
  );
}

export function Cover({ p, big, eager }: { p: Product; big?: boolean; eager?: boolean }) {
  return (
    <div
      className={`relative grid place-items-center overflow-hidden rounded-[18px] border-2 border-[#10201f] ${big ? "min-h-[320px] py-8" : "aspect-[4/3.3]"}`}
      style={{ background: `linear-gradient(180deg, ${p.bg}66 0%, ${p.bg} 100%)` }}
    >
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[22%] bg-[#10201f]/[0.07]" />
      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle,rgba(16,32,31,0.07)_1.2px,transparent_1.4px)] [background-size:16px_16px]" />
      {p.look === "flat" && p.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt="" loading={eager ? "eager" : "lazy"} decoding="async" className="absolute inset-0 size-full object-cover" />
      ) : (
      <Book eager={eager} src={p.image} screen={p.look === "screen"} bg={p.bg} emoji={p.emoji} className={p.image ? (big ? "w-[min(84%,440px)]" : "mb-[3%] w-[80%]") : (big ? "w-[min(44%,240px)]" : "mb-[3%] w-[46%]")} />
      )}
      {p.badge && <span className="absolute top-3 right-3 rotate-3 rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-2.5 py-0.5 text-[0.68rem] font-extrabold shadow-[2px_2px_0_#10201f]">{p.badge}</span>}
    </div>
  );
}

export function ProductCard({ p: p0, i, on }: { p: Product; i: number; on: boolean }) {
  const p = useLiveProduct(p0);
  const avail = platformsOf(p);
  const [pf, setPf] = useState<Platform>("direct");
  const { add, has, setOpen } = useCart();
  const inCart = has(p.id, pf);
  const [flash, setFlash] = useState(false);

  const onAdd = () => {
    if (inCart) return setOpen(true);
    add(p.id, pf);
    setFlash(true);
    setTimeout(() => setFlash(false), 1100);
  };

  return (
    <article
      style={{ transitionDelay: on ? `${(i % 4) * 70}ms` : "0ms" }}
      className={`group flex flex-col rounded-[24px] border-2 border-[#10201f] bg-white p-3.5 text-[#10201f] shadow-[4px_4px_0_#10201f] transition-[translate,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1.5 hover:shadow-[7px_8px_0_#10201f] ${on ? "opacity-100" : "translate-y-8 opacity-0"}`}
    >
      <Link href={`/shop/${p.id}`} aria-label={`View ${p.title}`} className="block no-underline"><Cover p={p} eager={i < 6} /></Link>
      <h3 className="mt-4 font-display text-[1.2rem] leading-tight"><Link href={`/shop/${p.id}`} className="text-inherit no-underline hover:underline">{p.title}</Link></h3>
      <p className="mt-1 text-[0.85rem] font-semibold text-[#10201f]/60">{p.type} · {p.pages}</p>
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {avail.map((k) => (
          <PlatformPill key={k} p={k} active={pf === k} onClick={() => setPf(k)} />
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <span className="font-display text-[1.5rem] leading-none">{money(p.price)}</span>
        <button
          type="button"
          onClick={onAdd}
          className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[10px] px-4 text-sm font-extrabold transition-[translate,background-color] duration-300 hover:-translate-y-0.5 active:translate-y-0 ${inCart ? "bg-[#7dffd0] text-[#10201f]" : "bg-[#10201f] text-white"}`}
        >
          {inCart ? <Check size={16} strokeWidth={3} /> : <ShoppingBag size={16} />}
          <span key={String(flash || inCart)} className={flash ? "motion-safe:animate-[ae-pop_.4s_ease-out]" : ""}>{inCart ? (flash ? "Added!" : "View cart") : "Add to cart"}</span>
        </button>
      </div>
    </article>
  );
}

function Featured({ p: p0, on }: { p: Product; on: boolean }) {
  const p = useLiveProduct(p0);
  const avail = platformsOf(p);
  const [pf, setPf] = useState<Platform>("direct");
  const { add, has, setOpen } = useCart();
  const inCart = has(p.id, pf);
  return (
    <article
      style={{ background: "linear-gradient(135deg,#fdeeb4,#ffdcc7)" }}
      className={`${card} group relative mb-8 grid gap-6 overflow-hidden rounded-[32px] p-5 shadow-[7px_7px_0_#10201f] transition-[translate,opacity] duration-700 sm:p-7 md:grid-cols-[0.9fr_1.1fr] md:gap-10 ${on ? "opacity-100" : "translate-y-8 opacity-0"}`}
    >
      <svg aria-hidden="true" viewBox="0 0 60 60" className="pointer-events-none absolute top-4 right-5 size-12 motion-safe:animate-sway">
        <path d="M30 5l7 16 17 2-13 11 4 17-15-9-15 9 4-17L6 23l17-2z" fill="#ffe45e" stroke="#10201f" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <Link href={`/shop/${p.id}`} aria-label={`View ${p.title}`} className="group block no-underline"><Cover p={p} big eager /></Link>
      <div className="flex flex-col justify-center">
        <span className="mb-3 w-fit rounded-full border-2 border-[#10201f] bg-white px-3.5 py-1 text-xs font-extrabold tracking-[0.18em] uppercase">Featured · {p.type}</span>
        <h3 className="font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.05]"><Link href={`/shop/${p.id}`} className="text-inherit no-underline hover:underline">{p.title}</Link></h3>
        <p className="mt-3 max-w-[48ch] font-medium text-[#1b3b3f]">{p.blurb}</p>
        <ul className="mt-4 grid gap-1.5 text-sm font-bold sm:grid-cols-2">
          {["Colour and black & white", "Print as many times as you like", "Parent & teacher guide inside", "Instant digital download"].map((t) => (
            <li key={t} className="flex items-center gap-2"><Check size={15} strokeWidth={3} className="shrink-0" /> {t}</li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-extrabold">Buy on</span>
          {avail.map((k) => <PlatformPill key={k} p={k} active={pf === k} onClick={() => setPf(k)} />)}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="font-display text-4xl">{money(p.price)}</span>
          <button
            type="button"
            onClick={() => (inCart ? setOpen(true) : add(p.id, pf))}
            className={`inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 border-[#10201f] px-6 font-extrabold shadow-[4px_4px_0_#10201f] transition hover:-translate-y-0.5 ${inCart ? "bg-[#7dffd0]" : "bg-[#ff6b4a] text-white"}`}
          >
            {inCart ? <Check size={18} strokeWidth={3} /> : <ShoppingBag size={18} />}
            {inCart ? "In cart · View" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export function Shop({ limit }: { limit?: number } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.calm === "true";
    if (calm || !("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.06 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { catalog: shown } = useCart();
  const [seed, setSeed] = useState(0);
  useEffect(() => setSeed(newSeed()), []);
  const featured = shown.find((p) => p.featured);
  const filtered = shown.filter((p) => !p.featured && (f === "All" || p.type === f));
  const list = (f === "All" ? shuffled(filtered, seed) : filtered).slice(0, limit ?? 99);

  return (
    <div ref={ref}>
      {/* where to buy */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="text-sm font-extrabold">Also find us on</span>
        {(Object.keys(platforms) as Platform[]).map((k) => (
          <a
            key={k}
            href={platforms[k].storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border-2 border-[#10201f] px-4 py-1.5 text-sm font-extrabold shadow-[3px_3px_0_#10201f] transition hover:-translate-y-0.5"
            style={{ background: platforms[k].color, color: platforms[k].ink }}
          >
            {platforms[k].name}
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        ))}
      </div>

      {featured && <Featured p={featured} on={on} />}

      <div role="tablist" aria-label="Filter products" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button
            key={x}
            type="button"
            role="tab"
            aria-selected={f === x}
            onClick={() => setF(x)}
            className={`cursor-pointer rounded-full border-2 border-[#10201f] px-4 py-1.5 text-sm font-extrabold transition ${f === x ? "bg-[#10201f] text-white shadow-[3px_3px_0_rgba(16,32,31,0.3)]" : "bg-white text-[#10201f] hover:-translate-y-0.5"}`}
          >
            {x === "All" ? "All products" : x + "s"}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.id} p={p} i={i} on={on} />
        ))}
      </div>
      {limit && (
        <div className="mt-8 text-center">
          <Link href="/shop" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#10201f] bg-[#10201f] px-7 font-extrabold text-white no-underline shadow-[4px_4px_0_rgba(16,32,31,0.3)] transition hover:-translate-y-0.5">
            Browse the whole shop <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
