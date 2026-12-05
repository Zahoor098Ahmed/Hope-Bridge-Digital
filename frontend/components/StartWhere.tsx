"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { GraduationCap, HeartHandshake, Mic, SpellCheck, Sprout, Target, Volume2 } from "lucide-react";
import { AngelArticPhone, SpellPalsPhone, KidsLearningPhone, BloomFocusPhone, BloomLearnPhone, NexiaBridgePhone, AngelTalkPhone } from "./Mockups";
import { ArrowChip, buttonClass, cx } from "./ui";

export type StartItem = {
  slug: "angel-talk" | "angel-artic" | "spell-pals" | "kids-learning" | "bloomlearn" | "bloom-focus" | "nexia-bridge";
  name: string;
  accent: string;
  label: string; // short chip text
  q: string;
  a: string;
  mark: ReactNode;
};

const icons = { "angel-talk": Volume2, "angel-artic": Mic, "spell-pals": SpellCheck, "kids-learning": GraduationCap, bloomlearn: Sprout, "bloom-focus": Target, "nexia-bridge": HeartHandshake };

const ROW = 76; // px between chips
const SPAN = 3; // rendered each side; only ±2 are visible // chips rendered above / below the active one

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Flat line-art signpost in the same hand-drawn style as the "Why us" doodles. */
function Signpost() {
  const ink = "#10201f";
  const sway = (delay: number): CSSProperties => ({ transformBox: "fill-box", transformOrigin: "center", animationDelay: `${delay}s` });
  const spark = (x: number, y: number, r = 7) => <path d={`M${x} ${y - r}v${r * 2}M${x - r} ${y}h${r * 2}`} strokeWidth="2.6" />;
  return (
    <svg
      viewBox="0 0 240 350"
      className="mx-auto h-auto w-full max-w-[250px]"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={ink}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* ground + post */}
      <path d="M52 330h136" />
      <path d="M70 330c10-8 24-8 34-6M170 330c-10-8-22-8-30-6" strokeWidth="2.4" />
      <rect x="108" y="30" width="26" height="298" rx="9" fill="#ffe08a" />
      <path d="M118 78v18M124 150v22M117 214v16M125 262v20" strokeWidth="2.2" />

      {/* up-right arrow (violet) */}
      <g className="motion-safe:animate-sway" style={sway(0)}>
        <g transform="rotate(-20 120 62)">
          <path d="M56 44h104l28 18-28 18H56z" fill="#b7aaff" />
          <path d="M70 62h70" strokeWidth="2.4" />
        </g>
      </g>

      {/* sign board */}
      <rect x="28" y="106" width="186" height="62" rx="14" fill="#fff" />
      <text x="121" y="147" textAnchor="middle" fontSize="27" fill={ink} stroke="none" style={{ fontFamily: "var(--font-lilita), sans-serif" }}>
        Start where?
      </text>
      <circle cx="42" cy="119" r="2.6" fill={ink} stroke="none" />
      <circle cx="200" cy="119" r="2.6" fill={ink} stroke="none" />

      {/* right arrow (coral) */}
      <g className="motion-safe:animate-sway" style={sway(0.7)}>
        <path d="M44 186h114l28 18-28 18H44z" fill="#ffb3a0" />
        <path d="M58 204h78" strokeWidth="2.4" />
      </g>

      {/* left arrow (mint) */}
      <g className="motion-safe:animate-sway" style={sway(1.4)}>
        <path d="M196 236H82l-28 18 28 18h114z" fill="#8be0c3" />
        <path d="M184 254h-78" strokeWidth="2.4" />
      </g>

      {/* down-right arrow (sun) */}
      <g className="motion-safe:animate-sway" style={sway(2.1)}>
        <g transform="rotate(18 120 296)">
          <path d="M60 280h102l26 16-26 16H60z" fill="#ffd25a" />
          <path d="M74 296h68" strokeWidth="2.4" />
        </g>
      </g>

      {spark(26, 40)}
      {spark(214, 92, 6)}
      {spark(28, 222, 5)}
      <path d="M204 150c-8-6-10-10-10-14" stroke="none" />
    </svg>
  );
}

function PhoneFor({ slug }: { slug: StartItem["slug"] }) {
  if (slug === "angel-talk") return <AngelTalkPhone />;
  if (slug === "angel-artic") return <AngelArticPhone />;
  if (slug === "spell-pals") return <SpellPalsPhone />;
  if (slug === "kids-learning") return <KidsLearningPhone />;
  if (slug === "bloomlearn") return <BloomLearnPhone />;
  if (slug === "bloom-focus") return <BloomFocusPhone />;
  return <NexiaBridgePhone />;
}

export function StartWhere({ items }: { items: StartItem[] }) {
  const n = items.length;
  const [cursor, setCursor] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = mod(cursor, n);
  const cur = items[active];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden || document.documentElement.dataset.calm === "true") return;
      setCursor((c) => c + 1);
    }, 2000);
    return () => window.clearInterval(id);
  }, [paused]);

  const chips: number[] = [];
  for (let k = -SPAN; k <= SPAN; k++) chips.push(cursor + k);

  return (
    <div
      className="grid items-center gap-8 lg:grid-cols-[minmax(0,250px)_minmax(0,340px)_minmax(0,1fr)] lg:gap-4 xl:gap-6"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* 1. signpost */}
      <div className="hidden lg:block">
        <Signpost />
      </div>

      {/* 2. rolling chip column */}
      <div
        role="tablist"
        aria-label="What does your child need?"
        aria-orientation="vertical"
        className="relative mx-auto h-[420px] w-full max-w-[420px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_9%,#000_91%,transparent)] px-3 sm:h-[440px]"
      >
        {chips.map((virtual) => {
          const offset = virtual - cursor;
          const item = items[mod(virtual, n)];
          const Icon = icons[item.slug];
          const isActive = offset === 0;
          const dist = Math.abs(offset);
          return (
            <button
              key={virtual}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={dist <= 1 ? 0 : -1}
              onClick={() => setCursor(virtual)}
              style={
                {
                  "--accent": item.accent,
                  height: ROW - 12,
                  transform: `translateY(${offset * ROW}px) scale(${isActive ? 1.03 : dist === 1 ? 0.97 : 0.93})`,
                  opacity: dist >= 3 ? 0 : isActive ? 1 : dist === 1 ? 0.95 : 0.6,
                } as CSSProperties
              }
              className={cx(
                "absolute inset-x-3 top-[calc(50%-32px)] flex cursor-pointer items-center gap-3.5 rounded-full px-4 text-left font-extrabold transition-[transform,opacity,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] calm:transition-none",
                isActive
                  ? "z-10 bg-white text-ink shadow-[0_12px_28px_-14px_var(--accent)] ring-2 ring-[var(--accent)]"
                  : "bg-[color-mix(in_srgb,var(--accent)_24%,white)] text-ink/85 ring-1 ring-[var(--accent)]/25 hover:!opacity-100"
              )}
            >
              <span
                style={{ backgroundColor: item.accent }}
                className={cx("grid size-10 shrink-0 place-items-center rounded-full text-white transition-transform duration-500", isActive && "scale-110 -rotate-6")}
              >
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="min-w-0 text-[0.95rem] leading-tight sm:text-base">{item.label}</span>
              <span aria-hidden="true" className={cx("ml-auto text-lg transition-opacity", isActive ? "opacity-100" : "opacity-0")} style={{ color: item.accent }}>
                ●
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. preview card for the active need */}
      <div className="relative min-w-0">
        <div
          key={active}
          style={{ "--accent": cur.accent } as CSSProperties}
          className="motion-safe:animate-swap-in relative grid gap-x-4 gap-y-3 overflow-hidden rounded-[2.4rem] border-2 border-white/70 bg-[color-mix(in_srgb,var(--accent)_13%,white)] p-6 shadow-lift sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-[var(--accent)]/20 blur-3xl" />
          <div className="relative min-w-0 md:col-span-2">
            <div className="mb-3 flex items-center gap-3">
              {cur.mark}
              <span className="text-lg font-extrabold text-[var(--accent)] sm:text-xl">{cur.name}</span>
            </div>
            <p className="font-display text-[clamp(1.2rem,1.75vw,1.7rem)] leading-[1.15] tracking-[0.01em] text-ink lg:whitespace-nowrap">{cur.q}</p>
          </div>
          <div className="relative min-w-0 md:row-start-2">
            <p className="max-w-[40ch] font-semibold text-ink-soft">{cur.a}</p>
            <Link
              href={`/apps/${cur.slug}`}
              className={buttonClass("accent", "mt-5")}
            >
              Open {cur.name}
              <ArrowChip />
            </Link>
          </div>

          <div className="relative mx-auto hidden h-[400px] w-[212px] shrink-0 md:row-start-2 md:block" aria-hidden="true">
            <div className="absolute top-0 left-1/2 origin-top [transform:translateX(-50%)_scale(0.8)_rotate(3deg)]" inert>
              <PhoneFor slug={cur.slug} />
            </div>
          </div>
        </div>

        {/* progress dots */}
        <div className="mt-5 flex justify-center gap-2" aria-hidden="true">
          {items.map((it, i) => (
            <span key={it.slug} style={{ backgroundColor: i === active ? it.accent : undefined }} className={cx("h-2 rounded-full transition-all duration-500", i === active ? "w-8" : "w-2 bg-ink/15")} />
          ))}
        </div>
      </div>
    </div>
  );
}
