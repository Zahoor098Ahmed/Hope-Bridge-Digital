"use client";

import { useState } from "react";
import { Check, ShoppingBag, ArrowUpRight } from "lucide-react";
import { priceLabel, platformHref, platforms, platformsOf, type Platform, type Product } from "@/lib/products";
import { useCart, useLiveProduct } from "./CartProvider";
import { PlatformPill } from "./Shop";
import { FreeDownload } from "./FreeDownload";

export function ProductBuy({ p: p0 }: { p: Product }) {
  const p = useLiveProduct(p0);
  const avail = platformsOf(p);
  const [pf, setPf] = useState<Platform>("direct");
  const { add, has, setOpen } = useCart();
  const inCart = has(p.id, pf);
  const free = p.price === 0;
  const payment = free ? "No payment needed" : pf === "direct" ? "Secure payment with PayPal" : `Secure payment on ${platforms[pf].name}`;
  const benefits = p.type === "Bundle"
    ? [p.format, "Instant digital download", payment]
    : p.look === "screen"
      ? ["Interactive e-book: instant download, nothing is shipped", "Opens in any web browser, no app needed", payment]
      : [p.type === "eBook" ? "Instant digital download" : "Printable PDF: instant download, nothing is shipped", "Print as many copies as you need", payment];

  return (
    <div className="rounded-[28px] border-2 border-[#10201f] bg-white p-5 shadow-[5px_5px_0_#10201f] sm:p-6">
      <div className="flex items-end justify-between gap-3">
        <span className="font-display text-5xl leading-none">{priceLabel(p.price)}</span>
        <span className="text-sm font-bold text-[#1b3b3f]">{free ? "Just your name and email" : platforms[pf].note}</span>
      </div>

      {!free && avail.length > 1 && (
        <>
          <p className="mt-5 mb-2 text-xs font-extrabold tracking-[0.16em] uppercase">Choose your store</p>
          <div className="flex flex-wrap gap-2">
            {avail.map((k) => <PlatformPill key={k} p={k} active={pf === k} onClick={() => setPf(k)} />)}
          </div>
        </>
      )}

      {free ? <FreeDownload id={p.id} /> : <button
        type="button"
        onClick={() => (inCart ? setOpen(true) : add(p.id, pf))}
        className={`mt-5 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#10201f] px-6 text-lg font-extrabold shadow-[4px_4px_0_#10201f] transition hover:-translate-y-0.5 ${inCart ? "bg-[#7dffd0]" : "bg-[#ff6b4a] text-white"}`}
      >
        {inCart ? <Check size={20} strokeWidth={3} /> : <ShoppingBag size={20} />}
        {inCart ? "In your cart · View cart" : "Add to cart"}
      </button>}
      {!free && pf !== "direct" && (
      <a
        href={platformHref(p, pf)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[#10201f] px-6 font-extrabold no-underline transition hover:-translate-y-0.5"
        style={{ background: platforms[pf].color, color: platforms[pf].ink }}
      >
        Buy now on {platforms[pf].name} <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      )}

      <ul className="mt-5 grid gap-2 text-sm font-bold">
        {benefits.filter(Boolean).map((t) => (
          <li key={t} className="flex items-center gap-2"><Check size={15} strokeWidth={3} className="shrink-0 text-[#18a57b]" /> {t}</li>
        ))}
      </ul>
    </div>
  );
}
