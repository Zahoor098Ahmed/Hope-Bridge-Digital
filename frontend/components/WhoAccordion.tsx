"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, HandHeart, School, Stethoscope, Users } from "lucide-react";
import { cx } from "./ui";

const INK = "#10201f";

function Doodle({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="block h-full w-full">
      {children}
    </svg>
  );
}
const Spark = ({ x, y, r = 7 }: { x: number; y: number; r?: number }) => <path d={`M${x} ${y - r}v${r * 2}M${x - r} ${y}h${r * 2}`} strokeWidth="2.6" />;

const doodles = {
  children: (
    <Doodle>
      <ellipse cx="160" cy="48" rx="20" ry="24" fill="#ff8fb1" />
      <path d="M160 72l-4 6h8z" fill="#ff8fb1" />
      <path d="M160 78c0 30-6 50-30 76" />
      <path d="M152 36c2-6 6-9 11-9" strokeWidth="2.4" />
      <circle cx="84" cy="88" r="32" fill="#fff" />
      <path d="M66 62c4-14 14-18 20-14 6-6 20-2 22 12" fill="#ffb3cb" />
      <path d="M72 88q5 5 10 0M92 88q5 5 10 0M78 102q8 7 16 0" />
      <circle cx="68" cy="98" r="5" fill="#ffb3cb" stroke="none" />
      <circle cx="108" cy="98" r="5" fill="#ffb3cb" stroke="none" />
      <path d="M58 124c-4 22 0 40 4 50h44c4-10 8-28 4-50-8-6-44-6-52 0z" fill="#b7aaff" />
      <path d="M62 138l-22 14M106 138l22-14" />
      <rect x="24" y="150" width="30" height="30" rx="6" fill="#ffd25a" />
      <text x="31" y="173" fontSize="22" fontWeight="800" fill={INK} stroke="none">A</text>
      <rect x="150" y="156" width="26" height="26" rx="6" fill="#8be0c3" />
      <text x="156" y="177" fontSize="20" fontWeight="800" fill={INK} stroke="none">B</text>
      <path d="M18 184h164" />
      <Spark x={30} y={56} />
      <Spark x={184} y={130} r={5} />
    </Doodle>
  ),
  parents: (
    <Doodle>
      <path d="M100 26c-12-9-18-15-18-21a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 6-6 12-18 21z" fill="#ff6b4a" transform="translate(0 12)" />
      <circle cx="70" cy="76" r="26" fill="#fff" />
      <path d="M52 60c6-16 30-18 38-2" fill="#ffd0e6" />
      <path d="M60 76q4 4 8 0M76 76q4 4 8 0M64 88q6 6 12 0" />
      <path d="M36 176c-2-34 6-70 34-70s36 36 34 70z" fill="#8be0c3" />
      <circle cx="142" cy="108" r="19" fill="#fff" />
      <path d="M130 100c4-10 20-12 26-2" fill="#ffd25a" />
      <path d="M136 108q3 3 6 0M148 108q3 3 6 0M139 117q5 5 10 0" />
      <path d="M118 176c-2-24 4-46 24-46s26 22 24 46z" fill="#ffb3cb" />
      <path d="M100 150l18-10" />
      <path d="M88 124l22 14" />
      <path d="M14 184h172" />
      <Spark x={26} y={52} />
      <Spark x={176} y={62} r={6} />
    </Doodle>
  ),
  teachers: (
    <Doodle>
      <rect x="22" y="22" width="156" height="104" rx="12" fill="#e4f8e8" />
      <rect x="22" y="22" width="156" height="104" rx="12" strokeWidth="5" />
      <text x="40" y="82" fontSize="38" fontWeight="800" fill={INK} stroke="none">A B C</text>
      <path d="M40 98h60M40 110h40" strokeWidth="2.6" />
      <path d="M148 52l8 8 14-16" strokeWidth="4" stroke="#18a57b" />
      <path d="M62 126v46M138 126v46M50 172h24M126 172h24" />
      <circle cx="146" cy="160" r="18" fill="#ff6b4a" />
      <path d="M146 142c0-8 6-12 12-12" />
      <path d="M150 146c8 0 14-6 14-6" fill="#8be0c3" />
      <path d="M100 176h-24c-6 0-8-6-4-9l30-22" />
      <Spark x={176} y={22} r={6} />
      <Spark x={14} y={150} r={5} />
    </Doodle>
  ),
  therapists: (
    <Doodle>
      <rect x="44" y="26" width="112" height="146" rx="14" fill="#fff" />
      <rect x="76" y="16" width="48" height="22" rx="8" fill="#b7aaff" />
      <path d="M60 64h30M60 90h30M60 116h30" strokeWidth="2.6" />
      <path d="M98 64l5 5 9-11M98 90l5 5 9-11M98 116l5 5 9-11" stroke="#18a57b" strokeWidth="3.4" />
      <path d="M58 150h20l8-18 12 30 12-22 8 10h18" stroke="#ff6b4a" strokeWidth="3.4" />
      <path d="M150 68c18 0 26 12 26 26v22c0 14-10 24-24 24s-22-8-22-20" />
      <circle cx="152" cy="140" r="9" fill="#ffd25a" />
      <Spark x={22} y={60} />
      <Spark x={180} y={176} r={5} />
    </Doodle>
  ),
} satisfies Record<string, ReactNode>;

const icons = { children: HandHeart, parents: Users, teachers: School, therapists: Stethoscope };

export type WhoItem = {
  key: keyof typeof doodles;
  title: string;
  label: string; // short label for the collapsed card
  text: string;
  bg: string;
  chips: { slug: string; name: string; accent: string }[];
};

function Chips({ chips }: { chips: WhoItem["chips"] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((c) => (
        <Link
          key={c.slug}
          href={`/apps/${c.slug}`}
          style={{ ["--accent" as string]: c.accent } as CSSProperties}
          className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-sm font-bold whitespace-nowrap text-ink no-underline ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:bg-white hover:ring-[var(--accent)]"
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-[var(--accent)]" />
          {c.name}
          <ArrowUpRight size={14} aria-hidden="true" className="opacity-50" />
        </Link>
      ))}
    </div>
  );
}

/** Expanding cards: one open card with its illustration, the rest folded to a number and a label. */
export function WhoAccordion({ items }: { items: WhoItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden || document.documentElement.dataset.calm === "true") return;
      setActive((a) => (a + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, active, items.length]);

  const intent = (i: number) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActive(i), 110);
  };

  return (
    <>
      {/* ─── Desktop ─── */}
      <div
        className="hidden h-[540px] gap-4 lg:flex"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => {
          window.clearTimeout(hoverTimer.current);
          setPaused(false);
        }}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {items.map((it, i) => {
          const on = i === active;
          const Icon = icons[it.key];
          return (
            <article
              key={it.key}
              style={{ backgroundColor: it.bg, flexGrow: on ? 3.4 : 1 }}
              onPointerEnter={() => !on && intent(i)}
              onClick={() => setActive(i)}
              className={cx(
                "group relative min-w-0 basis-0 overflow-hidden rounded-[2.4rem] text-[#10201f] transition-[flex-grow,box-shadow] duration-[800ms] ease-[cubic-bezier(0.32,0.72,0,1)] calm:transition-none",
                on ? "shadow-lift" : "cursor-pointer hover:shadow-soft"
              )}
            >
              {/* folded state */}
              <button
                type="button"
                onFocus={() => setActive(i)}
                aria-expanded={on}
                aria-label={`${it.title}: ${it.label}`}
                tabIndex={on ? -1 : 0}
                className={cx(
                  "absolute inset-0 flex flex-col justify-between p-6 text-left transition-opacity duration-300",
                  on ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
                )}
              >
                <span className="font-display text-[clamp(3rem,5vw,4.6rem)] leading-none text-[#10201f]/18">{String(i + 1).padStart(2, "0")}.</span>
                <span className="block">
                  <span className="mb-3 grid size-11 place-items-center rounded-2xl bg-white/80 shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="block font-display text-[1.45rem] leading-tight">{it.label}</span>
                </span>
              </button>

              {/* open state: fixed width so text never reflows while the card grows */}
              <div
                aria-hidden={!on}
                className={cx(
                  "absolute inset-0 flex min-w-[470px] flex-col gap-5 p-6 transition-[opacity,transform] duration-500 xl:p-7",
                  on ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-4 opacity-0"
                )}
              >
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.8rem] bg-white/55">
                  <span aria-hidden="true" className="absolute top-3 left-5 font-display text-[3.4rem] leading-none text-[#10201f]/12">{String(i + 1).padStart(2, "0")}.</span>
                  <div className={cx("absolute inset-x-4 inset-y-5 mx-auto flex max-w-[420px] items-center justify-center transition-transform duration-[900ms] ease-out", on ? "scale-100" : "scale-90")}>{doodles[it.key]}</div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white shadow-soft">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[clamp(1.7rem,2.4vw,2.2rem)] leading-tight">{it.title}</h3>
                    <p className="mt-1.5 max-w-[56ch] leading-snug font-semibold text-[#10201f]/70">{it.text}</p>
                  </div>
                </div>
                <Chips chips={it.chips} />
              </div>
            </article>
          );
        })}
      </div>

      {/* ─── Tablet / phone: simple accordion ─── */}
      <div className="grid gap-3 lg:hidden">
        {items.map((it, i) => {
          const on = i === active;
          const Icon = icons[it.key];
          return (
            <article key={it.key} style={{ backgroundColor: it.bg }} className="overflow-hidden rounded-[2rem] text-[#10201f] shadow-soft">
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setActive(on ? -1 : i)}
                className="flex w-full cursor-pointer items-center gap-4 p-5 text-left"
              >
                <span className="font-display text-[2rem] leading-none text-[#10201f]/25">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/85">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[1.45rem] leading-tight">{it.title}</span>
                  <span className="block text-sm font-bold text-[#10201f]/60">{it.label}</span>
                </span>
                <span aria-hidden="true" className={cx("text-2xl font-bold transition-transform duration-300", on && "rotate-45")}>+</span>
              </button>
              <div className={cx("grid transition-[grid-template-rows] duration-500 ease-out", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className="overflow-hidden">
                  <div className="space-y-4 px-5 pb-6">
                    <div className="mx-auto h-[220px] max-w-[280px] rounded-3xl bg-white/55 p-3">{doodles[it.key]}</div>
                    <p className="leading-snug font-semibold text-[#10201f]/75">{it.text}</p>
                    <Chips chips={it.chips} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
