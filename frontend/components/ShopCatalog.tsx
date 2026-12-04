"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { platforms, type Platform, type ProductType } from "@/lib/products";
import { ProductCard } from "./Shop";
import { useCart } from "./CartProvider";
import { newSeed, shuffled } from "@/lib/shuffle";

const TYPES: ("All" | ProductType)[] = ["All", "eBook", "Printable", "Bundle"];
const SORTS = [
  ["featured", "Featured"],
  ["low", "Price: low to high"],
  ["high", "Price: high to low"],
] as const;

const chip = (on: boolean) =>
  `cursor-pointer rounded-full border-2 border-[#10201f] px-4 py-1.5 text-sm font-extrabold transition ${on ? "bg-[#10201f] text-white shadow-[3px_3px_0_rgba(16,32,31,0.3)]" : "bg-white text-[#10201f] hover:-translate-y-0.5"}`;

export function ShopCatalog() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [pf, setPf] = useState<"all" | Exclude<Platform, "direct">>("all");
  const [sort, setSort] = useState<(typeof SORTS)[number][0]>("featured");

  const { catalog } = useCart();
  const [seed, setSeed] = useState(0);
  useEffect(() => setSeed(newSeed()), []);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    let l = catalog.filter(
      (p) =>
        (type === "All" || p.type === type) &&
        (pf === "all" || pf in p.sold) &&
        (!t || (p.title + " " + p.blurb + " " + p.type).toLowerCase().includes(t)),
    );
    if (sort === "featured" && type === "All") l = shuffled(l, seed); // mix all products on "All"
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [q, type, pf, sort, catalog, seed]);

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
                {x === "All" ? "All" : x + "s"}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Store">
            <button type="button" aria-pressed={pf === "all"} onClick={() => setPf("all")} className={chip(pf === "all")}>Any store</button>
            {(["etsy", "gumroad", "tpt"] as const).map((k) => (
              <button key={k} type="button" aria-pressed={pf === k} onClick={() => setPf(k)} className={chip(pf === k)}>{platforms[k].short}</button>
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

      <p className="mb-4 text-sm font-bold text-ink-soft" aria-live="polite">{list.length} product{list.length === 1 ? "" : "s"}</p>
      {list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id} p={p} i={i} on />)}
        </div>
      ) : (
        <div className="rounded-[28px] border-2 border-dashed border-[#10201f]/40 p-12 text-center">
          <div className="mb-2 text-5xl">🔎</div>
          <p className="font-display text-xl">Nothing matches yet</p>
          <button type="button" onClick={() => { setQ(""); setType("All"); setPf("all"); }} className="mt-3 cursor-pointer font-bold underline underline-offset-4">Clear filters</button>
        </div>
      )}
    </div>
  );
}
