"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Check, ShoppingBag, ArrowUpRight, ChevronLeft, ChevronRight, Download, LayoutGrid, Loader2, Pause, Play, Printer } from "lucide-react";
import { matchesBundleFilter, matchesShopType, money, priceLabel, platforms, platformsOf, storeLinks, type BundleFilter, type Platform, type Product, type ShopType } from "@/lib/products";
import { useCart, useLiveProduct } from "./CartProvider";
import { newSeed, shuffled } from "@/lib/shuffle";

const FILTERS: ShopType[] = ["All", "Grammar", "Circle It", "Odd One Out", "Token Economy", "Bundle", "Free"];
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

function CoverImage({ src, eager, className = "" }: { src: string; eager?: boolean; className?: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <>
      {!loaded && (
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[#f4efe2]/85">
          <span className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          <Loader2 size={20} className="relative animate-spin text-[#10201f]/45" />
        </span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        decoding="async"
        src={src}
        alt=""
        loading={eager ? "eager" : "lazy"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}

/** A realistic book: spine hinge, page-edge stack, glossy sheen, slight 3D tilt and a soft ground shadow. */
export function Book({ src, bg, emoji, className = "", screen, eager }: { src?: string; bg: string; emoji?: string; className?: string; screen?: boolean; eager?: boolean }) {
  return (
    <div className={`relative ${screen && src ? "aspect-[16/10]" : src ? "aspect-[1263/893]" : "aspect-[3/4]"} ${className}`}>
      <span aria-hidden="true" className="absolute -bottom-[7%] left-[6%] h-[7%] w-[96%] rounded-[50%] bg-[#10201f]/30 blur-md transition-transform duration-500 group-hover:scale-x-105" />
      <div
        className={`relative size-full rounded-[4px_9px_9px_4px] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] [transform-origin:left_center] ${screen ? "group-hover:-translate-y-1" : "[transform:perspective(1100px)_rotateY(-17deg)_rotateX(1.5deg)] group-hover:[transform:perspective(1100px)_rotateY(-6deg)_rotateX(0deg)_translateY(-4px)]"}`}
        style={{ background: bg, boxShadow: screen ? "0 0 0 1px #0d0f12, 0 10px 16px rgba(16,32,31,0.3)" : "1px 1px 0 #f6f3ec, 2px 2px 0 #cfcabd, 3px 3px 0 #f6f3ec, 4px 4px 0 #cfcabd, 5px 5px 0 #f6f3ec, 6px 6px 0 #bdb8aa, 9px 10px 14px rgba(16,32,31,0.28)" }}
      >
        <div className={`absolute inset-0 overflow-hidden ${screen ? "rounded-[11px] border-[4px] border-[#1b1d22] bg-[#1b1d22]" : "rounded-[4px_9px_9px_4px]"}`}>
          {src ? (
            <CoverImage src={src} eager={eager} className={`absolute inset-0 size-full object-cover ${screen ? "rounded-[6px]" : ""}`} />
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

const TOKEN_BUNDLE_COVERS = [
  "/shop/tokens-nectar-to-honey/cover.jpg",
  "/shop/tokens-seed-to-bloom/cover.jpg",
  "/shop/tokens-ground-to-galaxy/cover.jpg",
  "/shop/tokens-hangar-to-horizon/cover.jpg",
  "/shop/tokens-depot-to-destination/cover.jpg",
];

const FAN_POSE = [
  "-translate-x-[34%] translate-y-2 -rotate-12 scale-[0.86] z-10 group-hover:-translate-x-[40%] group-hover:-rotate-[15deg]",
  "-translate-x-[17%] translate-y-0.5 -rotate-6 scale-[0.92] z-20 group-hover:-translate-x-[21%] group-hover:-rotate-8",
  "translate-x-0 -translate-y-1 rotate-0 scale-100 z-30 group-hover:-translate-y-2 group-hover:scale-[1.04]",
  "translate-x-[17%] translate-y-0.5 rotate-6 scale-[0.92] z-20 group-hover:translate-x-[21%] group-hover:rotate-8",
  "translate-x-[34%] translate-y-2 rotate-12 scale-[0.86] z-10 group-hover:translate-x-[40%] group-hover:rotate-[15deg]",
];

export function Cover({ p, big, eager }: { p: Product; big?: boolean; eager?: boolean }) {
  const isTokenBundle = p.id === "tokens-complete-set";
  const isBundle = p.type === "Bundle";
  const isFlatBundle = isBundle && !isTokenBundle && p.look === "flat" && !!p.image;
  const frame = isFlatBundle ? "aspect-[1263/893]" : big ? "min-h-[250px] py-6 sm:min-h-[320px]" : "aspect-[4/3.3]";

  return (
    <div
      className={`relative grid place-items-center overflow-hidden rounded-[18px] border-2 border-[#10201f] ${frame}`}
      style={{ background: `linear-gradient(180deg, ${p.bg}66 0%, ${p.bg} 100%)` }}
    >
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[22%] bg-[#10201f]/[0.07]" />
      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle,rgba(16,32,31,0.07)_1.2px,transparent_1.4px)] [background-size:16px_16px]" />
      {isTokenBundle ? (
        <div className={`relative flex w-full items-center justify-center ${big ? "h-[250px]" : "h-[78%]"}`}>
          {TOKEN_BUNDLE_COVERS.map((src, idx) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              className={`absolute aspect-[3/4] h-[88%] rounded-lg border-2 border-[#10201f] bg-white object-cover shadow-[0_10px_20px_-6px_rgba(16,32,31,0.38)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${FAN_POSE[idx]}`}
            />
          ))}
        </div>
      ) : p.look === "flat" && p.image ? (
        <CoverImage src={p.image} eager={eager} className={`absolute inset-0 size-full ${isFlatBundle ? "object-contain" : "object-cover"}`} />
      ) : (
        <div className="relative grid w-full place-items-center">
          {isBundle && (
            <>
              <span aria-hidden="true" className="pointer-events-none absolute -rotate-6 h-[86%] w-[52%] rounded-xl border-2 border-[#10201f]/80 bg-white/85 shadow-sm transition-transform duration-500 group-hover:-rotate-10 group-hover:-translate-x-2" />
              <span aria-hidden="true" className="pointer-events-none absolute rotate-6 h-[86%] w-[52%] rounded-xl border-2 border-[#10201f]/80 bg-white/85 shadow-sm transition-transform duration-500 group-hover:rotate-10 group-hover:translate-x-2" />
            </>
          )}
          <Book eager={eager} src={p.image} screen={p.look === "screen"} bg={p.bg} emoji={p.emoji} className={p.image ? (big ? "w-[min(84%,440px)]" : p.look === "screen" ? "mb-[3%] w-[94%]" : "mb-[3%] w-[80%]") : (big ? "w-[min(44%,240px)]" : "mb-[3%] w-[46%]")} />
        </div>
      )}
      {isBundle && !big && (
        <span className="absolute top-3 left-3 rounded-full border-2 border-[#10201f] bg-[#10201f] px-2.5 py-0.5 text-[0.65rem] font-extrabold tracking-wider text-[#ffe45e] uppercase">
          {bundleLabel(p)}
        </span>
      )}
      {p.badge && !big && <span className={`absolute right-3 rotate-3 rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-2.5 py-0.5 text-[0.68rem] font-extrabold shadow-[2px_2px_0_#10201f] ${isBundle ? "bottom-3" : "top-3"}`}>{p.badge}</span>}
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
      {avail.length > 1 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {avail.map((k) => (
            <PlatformPill key={k} p={k} active={pf === k} onClick={() => setPf(k)} />
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <span className="font-display text-[1.5rem] leading-none">{priceLabel(p.price)}</span>
        {p.price === 0 ? (
          <Link href={`/shop/${p.id}`} className="inline-flex min-h-10 items-center gap-2 rounded-[10px] bg-[#ff6b4a] px-4 text-sm font-extrabold text-white no-underline transition-[translate] duration-300 hover:-translate-y-0.5">
            <Download size={16} /> Get it free
          </Link>
        ) : <button
          type="button"
          onClick={onAdd}
          className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[10px] px-4 text-sm font-extrabold transition-[translate,background-color] duration-300 hover:-translate-y-0.5 active:translate-y-0 ${inCart ? "bg-[#7dffd0] text-[#10201f]" : "bg-[#10201f] text-white"}`}
        >
          {inCart ? <Check size={16} strokeWidth={3} /> : <ShoppingBag size={16} />}
          <span key={String(flash || inCart)} className={flash ? "motion-safe:animate-[ae-pop_.4s_ease-out]" : ""}>{inCart ? (flash ? "Added!" : "View cart") : "Add to cart"}</span>
        </button>}
      </div>
    </article>
  );
}

function bundleLabel(p: Product) {
  if (matchesBundleFilter(p, "ebooks")) return "E-book bundle";
  if (matchesBundleFilter(p, "printables")) return "Printable bundle";
  return "Bundle";
}

function Featured({ p }: { p: Product }) {
  const avail = platformsOf(p);
  const [pf, setPf] = useState<Platform>("direct");
  const { add, has, setOpen } = useCart();
  const inCart = has(p.id, pf);
  return (
    <article
      className={`${card} grid min-w-0 items-center gap-6 rounded-[28px] bg-white p-4 shadow-[5px_5px_0_#10201f] sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8`}
    >
      <Link href={`/shop/${p.id}`} aria-label={`View ${p.title}`} className="group block no-underline"><Cover p={p} big eager /></Link>
      <div className="flex min-w-0 flex-col justify-center px-1 pb-2 md:px-2">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className={`rounded-full border border-[#10201f] px-3 py-1 text-xs font-extrabold ${matchesBundleFilter(p, "ebooks") ? "bg-[#e5edff]" : "bg-[#e2f6e9]"}`}>{bundleLabel(p)}</span>
          {p.badge && <span className="rounded-full bg-[#ffe45e] px-3 py-1 text-xs font-extrabold">{p.badge}</span>}
        </div>
        <h3 className="font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.05] text-balance"><Link href={`/shop/${p.id}`} className="text-inherit no-underline hover:underline">{p.title}</Link></h3>
        <p className="mt-3 max-w-[48ch] font-medium text-[#1b3b3f]">{p.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs font-extrabold">
          {[p.pages, p.format].filter(Boolean).map((t) => (
            <li key={t} className="rounded-lg bg-[#f3f5ef] px-2.5 py-1.5">{t}</li>
          ))}
        </ul>
        {avail.length > 1 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-extrabold">Buy on</span>
            {avail.map((k) => <PlatformPill key={k} p={k} active={pf === k} onClick={() => setPf(k)} />)}
          </div>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[#10201f]/15 pt-5">
          <span className="font-display text-4xl">{money(p.price)}</span>
          <button
            type="button"
            onClick={() => (inCart ? setOpen(true) : add(p.id, pf))}
            className={`inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 border-[#10201f] px-5 font-extrabold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${inCart ? "bg-[#7dffd0]" : "bg-[#10201f] text-white hover:bg-[#263c3b]"}`}
          >
            {inCart ? <Check size={18} strokeWidth={3} /> : <ShoppingBag size={18} />}
            {inCart ? "In cart · View" : "Add to cart"}
          </button>
          <Link href={`/shop/${p.id}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-extrabold underline-offset-4 hover:underline">
            View bundle <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function BundleFilters({ value, onChange }: { value: BundleFilter; onChange: (filter: BundleFilter) => void }) {
  const options = [["all", "All bundles", LayoutGrid], ["ebooks", "E-book bundles", BookOpen], ["printables", "Printable bundles", Printer]] as const;
  return (
    <div role="group" aria-label="Bundle format" className="mb-6 flex w-fit max-w-full flex-wrap gap-1.5 rounded-2xl border border-[#10201f]/25 bg-white p-1.5">
      {options.map(([filter, label, Icon]) => (
        <button key={filter} type="button" aria-pressed={value === filter} onClick={() => onChange(filter)}
          className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm font-extrabold sm:px-4 ${value === filter ? "bg-[#10201f] text-white" : "hover:bg-[#fff6d5]"}`}>
          <Icon size={16} aria-hidden="true" />{label}
        </button>
      ))}
    </div>
  );
}

export function BundleShowcase({ bundles }: { bundles: Product[] }) {
  const slideRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = bundles.length;
  const current = count ? index % count : 0;
  const bundle = bundles[current];

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setInterval(() => {
      const slide = slideRef.current;
      if (slide && !slide.matches(":hover") && !slide.contains(document.activeElement)) {
        setIndex((i) => (i + 1) % count);
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, [count, current, paused]);

  if (!bundle) return null;
  const control = "grid size-10 cursor-pointer place-items-center rounded-full border-2 border-[#10201f] bg-white hover:bg-[#ffe45e]";

  return (
    <section aria-label="Featured bundles" className="mb-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <h2 className="font-display text-xl">Featured bundles</h2>
        {count > 1 && <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm font-extrabold">{current + 1} of {count}</span>
          <button type="button" aria-label="Previous bundle" className={control} onClick={() => setIndex((current + count - 1) % count)}>
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" aria-label={paused ? "Play bundle rotation" : "Pause bundle rotation"} className={control} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Next bundle" className={control} onClick={() => setIndex((current + 1) % count)}>
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>}
      </div>
      <div ref={slideRef}>
        <Featured key={bundle.id} p={bundle} />
      </div>
    </section>
  );
}

export function Shop({ limit }: { limit?: number } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const [bundleFilter, setBundleFilter] = useState<BundleFilter>("all");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.calm === "true";
    if (calm || !("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.06 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { catalog: shown, loaded } = useCart();
  const [seed, setSeed] = useState(0);
  useEffect(() => setSeed(newSeed()), []);
  const filtered = shown.filter((p) => matchesShopType(p, f) && (f !== "Bundle" || matchesBundleFilter(p, bundleFilter)));
  const list = f === "Bundle" ? filtered : (f === "All" ? shuffled(filtered, seed) : filtered).slice(0, limit ?? 99);
  // these two categories hold both kinds, so each kind gets its own heading
  const groups: [title: string, items: Product[]][] =
    f === "Circle It" || f === "Odd One Out"
      ? [
          [`${f} e-books`, filtered.filter((p) => p.type === "eBook").slice(0, limit ?? 99)],
          [`${f} printables`, filtered.filter((p) => p.type === "Printable").slice(0, limit ?? 99)],
        ]
      : [["", list]];

  return (
    <div ref={ref}>
      {/* where to buy */}
      {storeLinks.length > 0 && <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="text-sm font-extrabold">Also find us on</span>
        {storeLinks.map((k) => (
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
      </div>}

      <div role="group" aria-label="Filter products" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button
            key={x}
            type="button"
            aria-pressed={f === x}
            onClick={() => setF(x)}
            className={`cursor-pointer rounded-full border-2 border-[#10201f] px-4 py-1.5 text-sm font-extrabold transition ${f === x ? "bg-[#10201f] text-white shadow-[3px_3px_0_rgba(16,32,31,0.3)]" : "bg-white text-[#10201f] hover:-translate-y-0.5"}`}
          >
            {x === "All" ? "All products" : x === "Free" ? "Free downloads" : x === "Grammar" || x === "Token Economy" || x === "Circle It" || x === "Odd One Out" ? x : x + "s"}
          </button>
        ))}
      </div>

      {f === "Bundle" && (
        <>
          <BundleFilters value={bundleFilter} onChange={setBundleFilter} />
          <div className={loaded ? "" : "invisible"}><BundleShowcase key={bundleFilter} bundles={list} /></div>
        </>
      )}

      {/* the bundles are also featured on the first tab, so visitors see them without choosing "Bundles" */}
      {f === "All" && (
        <div className={loaded ? "" : "invisible"}><BundleShowcase bundles={shown.filter((p) => p.type === "Bundle")} /></div>
      )}

      {groups.map(([title, items]) => (
        <div key={title || "products"} className={`${title ? "mb-10 last-of-type:mb-0" : ""} ${loaded ? "" : "invisible"}`}>
          {title && items.length > 0 && <h3 className="mb-5 border-b-2 border-[#10201f] pb-2 font-display text-2xl">{title}</h3>}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard key={p.id} p={p} i={i} on={on} />
            ))}
          </div>
        </div>
      ))}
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
