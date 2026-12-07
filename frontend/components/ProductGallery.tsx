"use client";

import { useState } from "react";
import { isTokenEconomy, type Product } from "@/lib/products";
import { Book } from "./Shop";

const isCover = (src: string) => /\/cover\.jpg(\?.*)?$/.test(src);

export function ProductGallery({ p, previews }: { p: Product; previews: string[] }) {
  const [i, setI] = useState(0);
  const tints = [p.bg, "#fff", "#fdeeb4", "#b3fbff"];
  const isBundle = p.type === "Bundle";
  const pics = p.images?.length ? p.images : null;
  const flatGallery = p.look === "flat" || isTokenEconomy(p) || p.type === "Bundle";
  if (pics) {
    const cur = Math.min(i, pics.length - 1);
    const showBook = isCover(pics[cur]) && !flatGallery;
    return (
      <div className="min-w-0">
        <div className="overflow-hidden rounded-[24px] border-2 border-[#10201f] bg-white shadow-[5px_5px_0_#10201f] sm:rounded-[28px]">
          <div className="relative aspect-[1263/893] bg-[#fffaf0]" style={showBook ? { background: p.bg } : undefined}>
            {showBook ? (
              <div key={cur} className="motion-safe:animate-swap-in group grid size-full place-items-center pr-3 pb-3">
                <Book eager src={pics[cur]} bg={p.bg} emoji={p.emoji} className="h-[84%]" />
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={cur} decoding="async" src={pics[cur]} alt={`${p.title}: ${previews[cur] ?? `preview ${cur + 1}`}`} className="motion-safe:animate-swap-in size-full object-contain" />
            )}
          </div>
          <div className="flex items-center justify-between gap-3 border-t-2 border-[#10201f] px-4 py-2.5 text-sm font-extrabold">
            <span aria-live="polite">{previews[cur] ?? `Preview ${cur + 1}`}</span>
            <span className="shrink-0 text-[#4b6365]">{cur + 1} / {pics.length}</span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
          {pics.map((src, k) => (
            <button
              key={src}
              type="button"
              aria-label={`Show preview: ${previews[k] ?? k + 1}`}
              aria-pressed={cur === k}
              onClick={() => setI(k)}
              className={`cursor-pointer overflow-hidden rounded-2xl border-2 border-[#10201f] bg-white text-center transition ${cur === k ? "-translate-y-1 shadow-[4px_4px_0_#10201f]" : "opacity-80 hover:-translate-y-0.5 hover:opacity-100"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="eager" decoding="async" className={`aspect-[1263/893] w-full bg-[#fffaf0] object-contain ${isCover(src) && !flatGallery ? "p-1" : ""}`} style={isCover(src) && !flatGallery ? { background: p.bg } : undefined} />
              <span className={`block px-1 py-1.5 text-[0.7rem] font-extrabold leading-tight ${isBundle ? "line-clamp-2 break-words" : "truncate"}`}>{previews[k] ?? `Page ${k + 1}`}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[28px] border-2 border-[#10201f] shadow-[6px_6px_0_#10201f]" style={{ background: p.bg }}>
        <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle,rgba(16,32,31,0.1)_1.2px,transparent_1.4px)] [background-size:18px_18px]" />
        <span aria-hidden="true" className="absolute h-[72%] w-[44%] translate-x-6 rotate-6 rounded-xl border-2 border-[#10201f] bg-white/70" />
        {p.image && <img decoding="async" src={p.image} alt={p.title} className="absolute inset-0 size-full object-cover" />}
        <div key={i} className={`${p.image ? "hidden" : ""} motion-safe:animate-swap-in relative grid h-[78%] w-[50%] -rotate-2 place-items-center rounded-xl border-2 border-[#10201f] bg-white shadow-[4px_4px_0_#10201f]`}>
          <span className="text-7xl sm:text-8xl">{p.emoji}</span>
          <span className="absolute top-3 left-3 rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-2.5 py-0.5 text-[0.7rem] font-extrabold">{previews[i]}</span>
          <span className="absolute inset-x-4 bottom-4 grid gap-1.5">
            <span className="h-1.5 rounded-full bg-[#10201f]/25" />
            <span className="h-1.5 w-3/4 rounded-full bg-[#10201f]/25" />
            <span className="h-1.5 w-1/2 rounded-full bg-[#10201f]/25" />
          </span>
        </div>
        <span className="absolute top-4 left-4 rounded-full border-2 border-[#10201f] bg-white px-3 py-1 text-xs font-extrabold tracking-wide uppercase">{p.type}</span>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {previews.map((l, k) => (
          <button
            key={l}
            type="button"
            aria-label={`Preview: ${l}`}
            aria-pressed={i === k}
            onClick={() => setI(k)}
            className={`cursor-pointer rounded-2xl border-2 border-[#10201f] p-2 text-center transition ${i === k ? "-translate-y-1 shadow-[4px_4px_0_#10201f]" : "opacity-80 hover:-translate-y-0.5 hover:opacity-100"}`}
            style={{ background: tints[k % tints.length] }}
          >
            <span className="block text-2xl">{p.emoji}</span>
            <span className="block truncate text-[0.7rem] font-extrabold">{l}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
