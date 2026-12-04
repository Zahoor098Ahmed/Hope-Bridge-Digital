"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Star } from "lucide-react";

const PALETTE = ["#fde1f8", "#7dffd0", "#fdeeb4", "#b3fbff", "#ffdcc7", "#e4deff", "#e5f8b8"];

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.calm === "true";
    if (calm || !("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on] as const;
}

const card =
  "rounded-[26px] border-2 border-[#10201f] text-[#10201f] shadow-[4px_4px_0_#10201f] transition-[translate,scale,opacity,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]";

/* ───────── four calm steps: a "playhead" walks through them ───────── */
export function BloomSteps({ steps, accent }: { steps: { icon: ReactNode; title: string; text: string }[]; accent: string }) {
  const [ref, on] = useInView<HTMLOListElement>();
  const [cur, setCur] = useState(0);
  useEffect(() => {
    if (!on || document.documentElement.dataset.calm === "true") return;
    const id = setInterval(() => setCur((c) => (c + 1) % steps.length), 2200);
    return () => clearInterval(id);
  }, [on, steps.length]);

  return (
    <div>
      <div aria-hidden="true" className="mb-8 hidden h-[10px] overflow-hidden rounded-full border-2 border-[#10201f] bg-white lg:block">
        <div className="h-full rounded-full transition-[width] duration-[1200ms] ease-[cubic-bezier(0.32,0.72,0,1)]" style={{ width: `${((cur + 1) / steps.length) * 100}%`, background: accent }} />
      </div>
      <ol ref={ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li
            key={s.title}
            onMouseEnter={() => setCur(i)}
            style={{ backgroundColor: PALETTE[i % PALETTE.length], transitionDelay: `${i * 90}ms` }}
            className={`${card} relative p-6 pt-8 hover:-translate-y-1.5 ${on ? "opacity-100" : "translate-y-8 opacity-0"} ${cur === i ? "scale-[1.04] shadow-[7px_8px_0_#10201f]" : "scale-100"}`}
          >
            <span
              className="absolute -top-4 left-5 grid size-10 place-items-center rounded-full border-2 border-[#10201f] font-display text-lg text-white"
              style={{ background: accent }}
            >
              {i + 1}
            </span>
            <span className={`mb-4 grid size-14 place-items-center rounded-2xl border-2 border-[#10201f] bg-white transition-transform duration-500 [&_svg]:size-7 ${cur === i ? "motion-safe:animate-sway" : ""}`}>
              {s.icon}
            </span>
            <h3 className="mb-1.5 font-display text-[1.3rem] leading-tight">{s.title}</h3>
            <p className="text-[0.95rem] font-medium text-[#1b3b3f]">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────── chapter library: tap a chapter to mark it done ───────── */
export function BloomChapters({
  chapters,
  subjects,
  accent,
  scienceIcon,
}: {
  chapters: { id: string; number: number; title: string; concepts: string[]; icon: ReactNode }[];
  subjects: { title: string; icon: ReactNode; chapters: string[] }[];
  accent: string;
  scienceIcon: ReactNode;
}) {
  const [ref, on] = useInView<HTMLDivElement>(0.08);
  const [done, setDone] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setDone((d) => {
      const n = new Set(d);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  const pct = Math.round((done.size / chapters.length) * 100);

  return (
    <div ref={ref}>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <span className="grid size-12 place-items-center rounded-2xl border-2 border-[#10201f] bg-[#7dffd0] shadow-[3px_3px_0_#10201f] [&_svg]:size-7">{scienceIcon}</span>
        <h3 className="text-xl sm:text-2xl">Science · Grade 3 · {chapters.length} chapters</h3>
        <div className="ml-auto flex min-w-[220px] items-center gap-3">
          <div className="h-3.5 flex-1 overflow-hidden rounded-full border-2 border-[#10201f] bg-white">
            <div className="h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${pct}%`, background: accent }} />
          </div>
          <span className="w-24 text-right text-sm font-extrabold">{done.size}/{chapters.length} done{pct === 100 ? " 🎉" : ""}</span>
        </div>
      </div>
      <p className="mb-5 text-sm font-semibold text-ink-soft">Tap a chapter to mark it finished, just like a progress chart at home.</p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {chapters.map((ch, i) => {
          const isDone = done.has(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              aria-pressed={isDone}
              onClick={() => toggle(ch.id)}
              style={{ backgroundColor: PALETTE[i % PALETTE.length], transitionDelay: on ? `${(i % 4) * 70}ms` : "0ms", rotate: i % 2 ? "0.6deg" : "-0.6deg" }}
              className={`${card} group relative flex h-full cursor-pointer flex-col p-5 text-left hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[7px_8px_0_#10201f] ${on ? "opacity-100" : "translate-y-8 scale-95 opacity-0"}`}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl border-2 border-[#10201f] bg-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 [&_svg]:size-7">
                  {ch.icon}
                </span>
                <span className="rounded-full border-2 border-[#10201f] bg-white px-2.5 py-0.5 text-[0.72rem] font-extrabold">Chapter {ch.number}</span>
              </div>
              <h4 className="mb-3 font-display text-[1.15rem] leading-snug">{ch.title}</h4>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {ch.concepts.map((c) => (
                  <span key={c} className="rounded-full border border-[#10201f]/40 bg-white/70 px-2 py-0.5 text-[0.74rem] font-semibold">
                    {c}
                  </span>
                ))}
              </div>
              <span
                aria-hidden="true"
                className={`absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border-2 border-[#10201f] transition-[scale,opacity,rotate] duration-500 ${
                  isDone ? "scale-100 rotate-0 bg-[#ffe45e] opacity-100" : "scale-50 -rotate-45 opacity-0"
                }`}
              >
                <Star size={18} fill="#10201f" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {subjects.map((s, si) => (
          <div
            key={s.title}
            style={{ backgroundColor: PALETTE[(si + 3) % PALETTE.length], transitionDelay: on ? `${si * 120}ms` : "0ms" }}
            className={`${card} p-6 sm:p-8 ${on ? "opacity-100" : "translate-y-8 opacity-0"}`}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl border-2 border-[#10201f] bg-white [&_svg]:size-6">{s.icon}</span>
              <h3 className="text-xl">{s.title}</h3>
            </div>
            <ol className="grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
              {s.chapters.map((c, i) => (
                <li key={c} className="group flex items-center gap-3 rounded-xl bg-white/60 px-2.5 py-1.5 text-[0.95rem] font-semibold transition duration-300 hover:translate-x-1 hover:bg-white">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-white text-[0.72rem] font-extrabold transition-colors group-hover:bg-[#10201f] group-hover:text-white">
                    {i + 1}
                  </span>
                  {c}
                  <Check size={14} strokeWidth={3} className="ml-auto opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
