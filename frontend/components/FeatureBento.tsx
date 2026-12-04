"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";

const PALETTE = ["#fde1f8", "#7dffd0", "#fdeeb4", "#b3fbff", "#ffdcc7", "#e4deff"];

export type BentoItem = { title: string; items: string[]; icon: ReactNode };

export function FeatureBento({ features, accent = "#7a5af5" }: { features: BentoItem[]; accent?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.calm === "true";
    if (calm || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const wide = features.length % 3 === 2;

  return (
    <div ref={ref} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {features.map((f, i) => {
        const bg = PALETTE[i % PALETTE.length];
        const tilt = i % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]";
        return (
          <article
            key={f.title}
            style={{
              backgroundColor: bg,
              transitionDelay: `${(i % 3) * 90}ms`,
              ["--accent" as string]: accent,
            }}
            className={`group relative overflow-hidden rounded-[28px] border-2 border-[#10201f] p-6 text-[#10201f] shadow-[5px_5px_0_#10201f] transition-[translate,rotate,scale,opacity,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[8px_9px_0_#10201f] sm:p-7 ${tilt} ${
              shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-95 opacity-0"
            } ${wide && i === 0 ? "lg:col-span-2" : ""}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-5 font-display text-[7rem] leading-none text-[#10201f]/[0.07]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <svg aria-hidden="true" viewBox="0 0 60 60" className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 opacity-60 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110">
              <path d="M30 6l5 15 15 1-12 10 4 15-12-9-12 9 4-15L10 22l15-1z" fill="#fff" stroke="#10201f" strokeWidth="3" strokeLinejoin="round" />
            </svg>

            <div className="relative flex items-center gap-3">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-[#10201f] bg-white shadow-[3px_3px_0_#10201f] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 [&_svg]:h-7 [&_svg]:w-7">
                {f.icon}
              </span>
              <h3 className="font-display text-[1.45rem] leading-tight">{f.title}</h3>
            </div>

            <ul className="relative mt-5 grid gap-2.5">
              {f.items.map((it) => (
                <li key={it} className="flex items-start gap-2.5 text-[0.95rem] font-medium leading-snug">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-white">
                    <Check size={12} strokeWidth={3.5} />
                  </span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
