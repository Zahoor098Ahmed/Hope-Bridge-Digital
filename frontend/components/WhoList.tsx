"use client";

import { useEffect, useRef, useState } from "react";

const PALETTE = ["#fde1f8", "#7dffd0", "#fdeeb4", "#b3fbff", "#ffdcc7", "#e4deff", "#e5f8b8"];

function Row({ who, how, i, accent }: { who: string; how: string; i: number; accent: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.calm === "true";
    if (calm || !("IntersectionObserver" in window)) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      style={{ backgroundColor: PALETTE[i % PALETTE.length] }}
      className={`group relative grid items-center gap-4 rounded-[24px] border-2 border-[#10201f] p-5 text-[#10201f] shadow-[4px_4px_0_#10201f] transition-[translate,scale,opacity,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[7px_7px_0_#10201f] sm:grid-cols-[56px_1fr] sm:gap-5 sm:p-6 ${
        on ? "translate-x-0 scale-100 opacity-100" : "translate-x-10 scale-95 opacity-0"
      }`}
    >
      <span
        className="grid size-12 place-items-center rounded-2xl border-2 border-[#10201f] bg-white font-display text-xl shadow-[3px_3px_0_#10201f] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
        style={{ color: accent }}
      >
        {String(i + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-1 font-display text-[1.25rem] leading-tight">{who}</h3>
        <p className="font-medium leading-snug text-[#1b3b3f]">{how}</p>
      </div>
    </li>
  );
}

export function WhoList({ items, accent = "#7a5af5" }: { items: { who: string; how: string }[]; accent?: string }) {
  return (
    <ul className="grid gap-4">
      {items.map((a, i) => (
        <Row key={a.who} who={a.who} how={a.how} i={i} accent={accent} />
      ))}
    </ul>
  );
}
