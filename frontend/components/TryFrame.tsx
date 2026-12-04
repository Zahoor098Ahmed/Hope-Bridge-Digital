"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const INK = "#10201f";

function Star({ c, className = "" }: { c: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 60" className={className}>
      <path d="M30 5l7 16 17 2-13 11 4 17-15-9-15 9 4-17L6 23l17-2z" fill={c} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}
function Heart({ c, className = "" }: { c: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 60" className={className}>
      <path d="M30 52C8 36 6 20 16 13c7-4 13 0 14 6 1-6 7-10 14-6 10 7 8 23-14 39z" fill={c} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}
function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 30" className={className}>
      <path d="M4 18c10-18 18 18 28 0s18 18 28 0 18 18 28 0 18 18 28 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function TryFrame({ name, accent, mark, children }: { name: string; accent: string; mark: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [touched, setTouched] = useState(false);
  const [taps, setTaps] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.calm === "true";
    if (calm || !("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* floating stickers */}
      <Star c="#ffe45e" className="pointer-events-none absolute -top-7 left-[6%] z-10 size-12 motion-safe:animate-sway" />
      <Heart c="#fd9ac9" className="pointer-events-none absolute -top-5 right-[9%] z-10 size-11 motion-safe:animate-sway [animation-delay:-1.2s]" />
      <Star c="#7dffd0" className="pointer-events-none absolute -right-4 bottom-[18%] z-10 hidden size-12 motion-safe:animate-sway [animation-delay:-2s] lg:block" />
      <Squiggle className="pointer-events-none absolute -bottom-5 left-[10%] z-10 hidden h-8 w-28 sm:block" />

      {/* hint bubble */}
      {!touched && (
        <div className="pointer-events-none absolute -top-9 left-1/2 z-20 hidden -translate-x-1/2 sm:block" aria-hidden="true">
          <span className="relative inline-block rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-4 py-1.5 text-sm font-extrabold text-[#10201f] shadow-[3px_3px_0_#10201f] motion-safe:animate-bounce">
            👇 Go on, try it!
            <span className="absolute -bottom-[7px] left-1/2 size-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#10201f] bg-[#ffe45e]" />
          </span>
        </div>
      )}

      <div
        onPointerDownCapture={() => {
          setTouched(true);
          setTaps((t) => t + 1);
        }}
        style={{ ["--accent" as string]: accent }}
        className={`overflow-hidden rounded-[32px] border-2 border-[#10201f] bg-white shadow-[8px_8px_0_#10201f] transition-[translate,scale,opacity,rotate] duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
          on ? "translate-y-0 scale-100 rotate-0 opacity-100" : "translate-y-12 scale-[0.96] -rotate-1 opacity-0"
        }`}
      >
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b-2 border-[#10201f] bg-[#fdeeb4] px-3 py-3 sm:px-5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-3.5 rounded-full border-2 border-[#10201f] bg-[#ff6b6b]" />
            <span className="size-3.5 rounded-full border-2 border-[#10201f] bg-[#ffc75f]" />
            <span className="size-3.5 rounded-full border-2 border-[#10201f] bg-[#4cd38a]" />
          </span>
          <span className="flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-white px-3.5 py-1.5 text-sm font-extrabold text-[#10201f] shadow-[2px_2px_0_#10201f]">
            {mark} Live preview · {name}
          </span>
          <span className="hidden items-center justify-self-end gap-2 text-sm font-extrabold text-[#10201f] sm:flex">
            <span key={taps} className="rounded-full border-2 border-[#10201f] bg-[#7dffd0] px-2.5 py-0.5 motion-safe:animate-pulse">
              {taps === 0 ? "Interactive" : `${taps} tap${taps > 1 ? "s" : ""} ✨`}
            </span>
          </span>
        </div>
        {/* soft dotted backdrop */}
        <div className="bg-[radial-gradient(circle,rgba(16,32,31,0.08)_1.2px,transparent_1.4px)] [background-size:18px_18px]">
          {children}
        </div>
      </div>
    </div>
  );
}
