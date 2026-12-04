"use client";

import { useEffect, useRef, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";

const PALETTE = ["#fde1f8", "#7dffd0", "#fdeeb4", "#b3fbff", "#ffdcc7", "#e4deff", "#e5f8b8", "#ffe3ec"];
const EMOJI = ["👨‍👩‍👧", "📊", "💬", "🖐️", "📚", "🍎", "🔍", "🏢"];

export function NexiaPortals({ portals, accent }: { portals: [string, string][]; accent: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [sel, setSel] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.calm === "true";
    if (calm || !("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // gentle auto-tour until the visitor picks one
  useEffect(() => {
    if (!on || !auto || document.documentElement.dataset.calm === "true") return;
    const id = setInterval(() => setSel((s) => (s + 1) % portals.length), 2600);
    return () => clearInterval(id);
  }, [on, auto, portals.length]);

  const [who, job] = portals[sel];
  const desk = sel >= 6;

  return (
    <div ref={ref}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {portals.map(([w, j], i) => {
          const active = i === sel;
          return (
            <button
              key={w}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setAuto(false);
                setSel(i);
              }}
              onMouseEnter={() => {
                setAuto(false);
                setSel(i);
              }}
              style={{ backgroundColor: PALETTE[i], transitionDelay: on ? `${i * 70}ms` : "0ms", rotate: active ? "0deg" : i % 2 ? "0.7deg" : "-0.7deg" }}
              className={`relative cursor-pointer overflow-hidden rounded-[24px] border-2 border-[#10201f] p-5 text-left text-[#10201f] transition-[translate,scale,opacity,box-shadow,rotate] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] sm:p-6 ${
                on ? "opacity-100" : "translate-y-8 opacity-0"
              } ${active ? "-translate-y-1.5 scale-[1.03] shadow-[7px_8px_0_#10201f]" : "shadow-[4px_4px_0_#10201f]"}`}
            >
              <span className="mb-3 flex items-center justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl border-2 border-[#10201f] bg-white text-2xl ${active ? "motion-safe:animate-sway" : ""}`} aria-hidden="true">
                  {EMOJI[i]}
                </span>
                <span className="font-display text-sm opacity-60">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <b className="mb-1 block font-display text-[1.15rem] leading-tight">{w}</b>
              <span className="text-[0.9rem] font-medium text-[#1b3b3f]">{j}</span>
              <span className={`absolute right-0 bottom-0 left-0 h-1.5 origin-left transition-transform duration-500 ${active ? "scale-x-100" : "scale-x-0"}`} style={{ background: accent }} />
            </button>
          );
        })}
      </div>

      {/* what the selected portal looks like */}
      <div
        key={sel}
        aria-live="polite"
        className="motion-safe:animate-swap-in mt-6 flex flex-wrap items-center gap-4 rounded-[24px] border-2 border-[#10201f] bg-white p-5 shadow-[5px_5px_0_#10201f] sm:p-6"
      >
        <span className="grid size-14 place-items-center rounded-2xl border-2 border-[#10201f] text-white" style={{ background: accent }}>
          {desk ? <Monitor size={26} aria-hidden="true" /> : <Smartphone size={26} aria-hidden="true" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl leading-tight">{who} portal</p>
          <p className="text-sm font-semibold text-[#1b3b3f]">{job}</p>
        </div>
        <span className="rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-4 py-1.5 text-sm font-extrabold shadow-[2px_2px_0_#10201f]">
          {desk ? "Best on a computer · tables & side panels" : "Phone: bottom tab bar · Computer: left menu"}
        </span>
      </div>
    </div>
  );
}
