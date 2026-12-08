"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Search } from "lucide-react";
import { matchesBundleFilter, matchesShopType, type BundleFilter, type ProductType } from "@/lib/products";
import { BundleFilters, BundleShowcase, ProductCard } from "./Shop";
import { useCart } from "./CartProvider";
import { newSeed, shuffled } from "@/lib/shuffle";

const TYPES: ("All" | ProductType | "Token Economy")[] = ["All", "eBook", "Printable", "Token Economy", "Bundle"];
const SORTS = [
  ["featured", "Featured"],
  ["low", "Price: low to high"],
  ["high", "Price: high to low"],
] as const;

const chip = (on: boolean) =>
  `cursor-pointer rounded-full border-2 border-[#10201f] px-4 py-1.5 text-sm font-extrabold transition ${on ? "bg-[#10201f] text-white shadow-[3px_3px_0_rgba(16,32,31,0.3)]" : "bg-white text-[#10201f] hover:-translate-y-0.5"}`;

const TOKEN_BUNDLE_COVERS = [
  "/shop/tokens-nectar-to-honey/cover.jpg",
  "/shop/tokens-seed-to-bloom/cover.jpg",
  "/shop/tokens-ground-to-galaxy/cover.jpg",
  "/shop/tokens-hangar-to-horizon/cover.jpg",
  "/shop/tokens-depot-to-destination/cover.jpg",
];

function ProductSkeleton() {
  return (
    <div className="flex flex-col rounded-[24px] border-2 border-[#10201f] bg-white p-3.5 shadow-[4px_4px_0_#10201f]">
      <div className="relative aspect-[4/3.3] overflow-hidden rounded-[18px] border-2 border-[#10201f] bg-[#f4efe2]">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#f4efe2] via-white/70 to-[#f4efe2]" />
      </div>
      <div className="mt-4 h-6 w-4/5 animate-pulse rounded-lg bg-[#10201f]/10" />
      <div className="mt-2 h-4 w-1/2 animate-pulse rounded-md bg-[#10201f]/10" />
      <div className="mt-3 flex gap-1.5">
        <div className="h-5 w-14 animate-pulse rounded-full bg-[#10201f]/10" />
        <div className="h-5 w-12 animate-pulse rounded-full bg-[#10201f]/10" />
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <div className="h-7 w-10 animate-pulse rounded-md bg-[#10201f]/10" />
        <div className="h-10 w-28 animate-pulse rounded-[10px] bg-[#10201f]/15" />
      </div>
    </div>
  );
}

export function ShopCatalog() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [bundleFilter, setBundleFilter] = useState<BundleFilter>("all");
  const [sort, setSort] = useState<(typeof SORTS)[number][0]>("featured");

  const { catalog, loaded } = useCart();
  const [seed, setSeed] = useState(0);
  const [ready, setReady] = useState(false);
  const loadedUrls = useRef<Set<string>>(new Set());

  useEffect(() => setSeed(newSeed()), []);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    let l = catalog.filter(
      (p) =>
        matchesShopType(p, type) &&
        (type !== "Bundle" || matchesBundleFilter(p, bundleFilter)) &&
        (!t || (p.title + " " + p.blurb + " " + p.type).toLowerCase().includes(t)),
    );
    if (sort === "featured" && type === "All") l = shuffled(l, seed); // mix all products on "All"
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [q, type, bundleFilter, sort, catalog, seed]);

  useEffect(() => {
    if (!seed) return;
    const urls: string[] = [];
    for (const p of list.slice(0, 8)) {
      if (p.id === "tokens-complete-set") urls.push(...TOKEN_BUNDLE_COVERS);
      else if (p.image) urls.push(p.image);
    }
    const pending = urls.filter((u) => !loadedUrls.current.has(u));
    if (pending.length === 0) {
      setReady(true);
      return;
    }

    let cancelled = false;
    setReady(false);
    const minDelay = new Promise((r) => setTimeout(r, 320));
    const maxTimeout = new Promise((r) => setTimeout(r, 2500));
    const preloadAll = Promise.all(
      pending.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new window.Image();
            img.onload = () => {
              loadedUrls.current.add(src);
              resolve();
            };
            img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    );

    Promise.race([Promise.all([preloadAll, minDelay]), maxTimeout]).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [seed, type, bundleFilter, sort]);

  return (
    <div>
      <div className="mb-8 grid gap-4 rounded-[28px] border-2 border-[#10201f] bg-white p-4 shadow-[5px_5px_0_#10201f] sm:p-5">
        <label className="flex items-center gap-3 rounded-full border-2 border-[#10201f] bg-[#fffdf5] px-4">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search products</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search token boards, schedules, stories…"
            className="min-h-12 w-full bg-transparent font-semibold text-[#10201f] outline-none placeholder:text-[#10201f]/50"
          />
        </label>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Type">
            {TYPES.map((x) => (
              <button key={x} type="button" aria-pressed={type === x} onClick={() => setType(x)} className={chip(type === x)}>
                {x === "All" || x === "Token Economy" ? x : x + "s"}
              </button>
            ))}
          </div>
          <label className="ml-auto flex items-center gap-2 text-sm font-extrabold">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="cursor-pointer rounded-full border-2 border-[#10201f] bg-white px-3 py-1.5 font-bold">
              {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>
      </div>

      {type === "Bundle" && (
        <>
          <BundleFilters value={bundleFilter} onChange={setBundleFilter} />
          {loaded && !q.trim() && <BundleShowcase key={bundleFilter} bundles={list} />}
        </>
      )}

      {/* wait for the live catalogue so deleted or hidden products never flash up */}
      {!ready || !loaded ? (
        <div>
          <div className="mb-5 flex items-center gap-2.5 text-sm font-extrabold text-[#10201f]" role="status" aria-live="polite">
            <span className="inline-flex size-7 items-center justify-center rounded-full border-2 border-[#10201f] bg-[#ffe45e] shadow-[2px_2px_0_#10201f]">
              <Loader2 size={15} className="animate-spin" aria-hidden="true" />
            </span>
            <span>Loading products &amp; images…</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <ProductSkeleton key={idx} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm font-bold text-ink-soft" aria-live="polite">{list.length} product{list.length === 1 ? "" : "s"}</p>
          {list.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p, i) => <ProductCard key={p.id} p={p} i={i} on />)}
            </div>
          ) : (
            <div className="rounded-[28px] border-2 border-dashed border-[#10201f]/40 p-12 text-center">
              <div className="mb-2 text-5xl">🔎</div>
              <p className="font-display text-xl">Nothing matches yet</p>
              <button type="button" onClick={() => { setQ(""); setType("All"); }} className="mt-3 cursor-pointer font-bold underline underline-offset-4">Clear filters</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
