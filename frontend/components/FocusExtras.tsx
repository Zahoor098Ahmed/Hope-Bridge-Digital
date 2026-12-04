"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const PALETTE = ["#fde1f8", "#7dffd0", "#fdeeb4", "#b3fbff", "#ffdcc7", "#e4deff", "#e5f8b8", "#ffe3ec"];

function useInView<T extends HTMLElement>(threshold = 0.1) {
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

const card = "border-2 border-[#10201f] text-[#10201f] transition-[translate,scale,opacity,box-shadow,rotate] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]";

/* ───────── 8 worlds: pick a world, then pick up to 3 heroes ───────── */
export function HeroWorlds({ worlds, accent }: { worlds: { name: string; heroes: string[]; icon: ReactNode }[]; accent: string }) {
  const [ref, on] = useInView<HTMLDivElement>();
  const [w, setW] = useState(0);
  const [team, setTeam] = useState<string[]>([]);

  const pick = (h: string) =>
    setTeam((t) => (t.includes(h) ? t.filter((x) => x !== h) : t.length >= 3 ? [...t.slice(1), h] : [...t, h]));

  const world = worlds[w];
  return (
    <div ref={ref}>
      <div className="grid gap-4 min-[440px]:grid-cols-2 lg:grid-cols-4">
        {worlds.map((x, i) => {
          const active = i === w;
          return (
            <button
              key={x.name}
              type="button"
              aria-pressed={active}
              onClick={() => setW(i)}
              style={{ backgroundColor: PALETTE[i % PALETTE.length], transitionDelay: on ? `${(i % 4) * 70}ms` : "0ms", rotate: active ? "0deg" : i % 2 ? "0.7deg" : "-0.7deg" }}
              className={`${card} flex cursor-pointer items-center gap-3 rounded-[22px] p-4 text-left ${on ? "opacity-100" : "translate-y-8 opacity-0"} ${
                active ? "-translate-y-1 scale-[1.03] shadow-[6px_7px_0_#10201f]" : "shadow-[3px_3px_0_#10201f] hover:-translate-y-0.5"
              }`}
            >
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-[#10201f] bg-white [&_svg]:size-6 ${active ? "motion-safe:animate-sway" : ""}`}>{x.icon}</span>
              <span className="font-display text-[1.05rem] leading-tight">{x.name}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div key={w} className="motion-safe:animate-swap-in rounded-[28px] border-2 border-[#10201f] bg-white p-6 shadow-[5px_5px_0_#10201f] sm:p-8">
          <p className="mb-1 text-xs font-extrabold tracking-[0.18em] uppercase">World {w + 1} of {worlds.length}</p>
          <h3 className="mb-5 font-display text-2xl sm:text-3xl">{world.name}</h3>
          <div className="flex flex-wrap gap-3">
            {world.heroes.map((h, i) => {
              const sel = team.includes(h);
              return (
                <button
                  key={h}
                  type="button"
                  aria-pressed={sel}
                  onClick={() => pick(h)}
                  style={{ animationDelay: `${i * 70}ms`, backgroundColor: sel ? accent : "#fff", color: sel ? "#fff" : "#10201f" }}
                  className="motion-safe:animate-swap-in cursor-pointer rounded-full border-2 border-[#10201f] px-4 py-2 font-bold shadow-[3px_3px_0_#10201f] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[4px_5px_0_#10201f]"
                >
                  {sel && "★ "}
                  {h}
                </button>
              );
            })}
          </div>
          <p className="mt-5 text-sm font-semibold text-[#1b3b3f]">Tap heroes to build your team. Children can pick up to 3.</p>
        </div>

        <div className="rounded-[28px] border-2 border-[#10201f] bg-[#fdeeb4] p-6 shadow-[5px_5px_0_#10201f]">
          <p className="mb-4 font-display text-xl">Your hero team</p>
          <div className="grid gap-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`flex min-h-12 items-center gap-3 rounded-2xl border-2 border-dashed border-[#10201f]/50 px-4 py-2 font-bold transition-colors ${team[i] ? "!border-solid !border-[#10201f] bg-white" : ""}`}
              >
                <span className="grid size-7 place-items-center rounded-full border-2 border-[#10201f] bg-white text-xs">{i + 1}</span>
                {team[i] ? (
                  <span key={team[i]} className="motion-safe:animate-swap-in">{team[i]} says hello! 👋</span>
                ) : (
                  <span className="opacity-50">Empty slot</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── 15 games: adaptive-level bars pulse on each card ───────── */
export function FocusGames({ games, accent }: { games: [string, string][]; accent: string }) {
  const [ref, on] = useInView<HTMLDivElement>(0.08);
  const [hot, setHot] = useState(-1);

  useEffect(() => {
    if (!on || document.documentElement.dataset.calm === "true") return;
    const id = setInterval(() => setHot(Math.floor(Math.random() * games.length)), 1400);
    return () => clearInterval(id);
  }, [on, games.length]);

  return (
    <div ref={ref}>
      <style>{`@keyframes fg-lvl{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}`}</style>
      <div className="grid gap-4 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {games.map(([g, s], i) => (
          <div
            key={g}
            onMouseEnter={() => setHot(i)}
            style={{ backgroundColor: PALETTE[i % PALETTE.length], transitionDelay: on ? `${(i % 5) * 60}ms` : "0ms" }}
            className={`${card} group relative rounded-[20px] p-4 shadow-[3px_3px_0_#10201f] hover:-translate-y-1 hover:shadow-[5px_6px_0_#10201f] sm:p-5 ${on ? "opacity-100" : "translate-y-6 scale-95 opacity-0"} ${hot === i ? "scale-[1.04]" : ""}`}
          >
            <span className="mb-3 flex h-6 items-end gap-[3px]" aria-hidden="true">
              {[0, 1, 2, 3].map((b) => (
                <span
                  key={b}
                  className="w-1.5 origin-bottom rounded-sm"
                  style={{
                    height: `${40 + b * 20}%`,
                    background: accent,
                    transform: "scaleY(.5)",
                    animation: hot === i ? `fg-lvl 0.7s ease-in-out ${b * 90}ms infinite` : "none",
                  }}
                />
              ))}
            </span>
            <b className="block font-display text-[1.05rem] leading-tight">{g}</b>
            <span className="text-[0.86rem] font-medium text-[#1b3b3f]">{s}</span>
          </div>
        ))}
      </div>

      {/* Fun Zone */}
      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-[24px] border-2 border-[#10201f] bg-white p-5 shadow-[5px_5px_0_#10201f]">
        <span className="rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-3.5 py-1 text-xs font-extrabold tracking-[0.16em] uppercase">Fun Zone reward</span>
        {["🫧 Bubble Pop", "🦸 Hero Match", "✏️ Connect the Dots"].map((t, i) => (
          <span
            key={t}
            className="motion-safe:animate-sway rounded-full border-2 border-[#10201f] px-4 py-1.5 font-bold"
            style={{ backgroundColor: PALETTE[(i * 2 + 1) % PALETTE.length], animationDelay: `${-i * 1.1}s` }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
