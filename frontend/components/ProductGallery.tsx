"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { Book } from "./Shop";

const isCover = (src: string) => /\/cover\.jpg(\?.*)?$/.test(src);

export function ProductGallery({ p, previews }: { p: Product; previews: string[] }) {
  const [i, setI] = useState(0);
  const tints = [p.bg, "#fff", "#fdeeb4", "#b3fbff"];
  const pics = p.images?.length ? p.images : null;
  if (pics) {
    const cur = Math.min(i, pics.length - 1);
    return (
      <div>
        <div className="relative aspect-[1263/893] overflow-hidden rounded-[28px] border-2 border-[#10201f] bg-white shadow-[6px_6px_0_#10201f]" style={isCover(pics[cur]) ? { background: p.bg } : undefined}>
          {isCover(pics[cur]) ? (
            <div key={cur} className="motion-safe:animate-swap-in group grid size-full place-items-center pr-3 pb-3">
              <Book eager src={pics[cur]} bg={p.bg} emoji={p.emoji} className="h-[84%]" />
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={cur} decoding="async" src={pics[cur]} alt={`${p.title}: ${previews[cur] ?? `preview ${cur + 1}`}`} className="motion-safe:animate-swap-in size-full object-cover" />
          )}
          <span className="absolute top-4 left-4 rounded-full border-2 border-[#10201f] bg-white px-3 py-1 text-xs font-extrabold tracking-wide uppercase">{p.type}</span>
          <span className="absolute right-4 bottom-4 rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-3 py-1 text-xs font-extrabold">{previews[cur] ?? `Preview ${cur + 1}`}</span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3">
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
              <img src={src} alt="" loading="eager" decoding="async" className={`aspect-[1263/893] w-full ${isCover(src) ? "object-contain p-1" : "object-cover"}`} style={isCover(src) ? { background: p.bg } : undefined} />
              <span className="block truncate px-1 py-1 text-[0.7rem] font-extrabold">{previews[k] ?? `Page ${k + 1}`}</span>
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
