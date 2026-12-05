"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./ui";

export type JourneyItem = {
  slug: string;
  name: string;
  accent: string;
  verb: string;
  text: string;
  mark: ReactNode;
};

const STEP = ["one", "two", "three", "four", "five"];

// Path in a 1200 x 480 box (top 80 cropped); the five nodes sit evenly along it.
const W = 1200;
const TOP = 80; // crop the empty space above the road
const H = 480;
const PATH =
  "M0 320 C50 360 75 375 120 375 C215 375 265 245 360 245 C455 245 505 360 600 360 C695 360 745 235 840 235 C935 235 985 165 1080 165 C1130 165 1165 175 1200 185";
const NODES: [number, number][] = [
  [120, 375],
  [360, 245],
  [600, 360],
  [840, 235],
  [1080, 165],
];
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/** A winding road that draws itself as you scroll, lighting up one app after another. */
export function JourneyPath({ items }: { items: JourneyItem[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const box = boxRef.current;
    const path = pathRef.current;
    if (!box || !path) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.calm === "true";
    if (reduced) {
      path.style.strokeDashoffset = "0";
      setReached(items.length - 1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = box.getBoundingClientRect();
      // 0 when the box top enters the lower third, 1 when its middle reaches the upper half
      const p = clamp((vh * 0.88 - r.top) / (r.height * 0.95));
      path.style.strokeDashoffset = String(1 - p);
      let hit = -1;
      NODES.forEach(([x], i) => {
        if (p >= x / W - 0.015) hit = i;
      });
      setReached((prev) => (prev === hit ? prev : hit));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items.length]);

  return (
    <>
      {/* ─── Desktop: winding road ─── */}
      <div ref={boxRef} className="relative hidden aspect-[1200/480] w-full lg:block">
        <svg viewBox={`0 ${TOP} ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="jp-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
              {items.map((it, i) => (
                <stop key={it.slug} offset={`${(NODES[i][0] / W) * 100}%`} stopColor={it.accent} />
              ))}
            </linearGradient>
          </defs>
          {/* dotted guide track */}
          <path d={PATH} fill="none" stroke="#1b3b3f" strokeOpacity="0.09" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
          {/* the drawing line */}
          <path
            ref={pathRef}
            d={PATH}
            pathLength={1}
            fill="none"
            stroke="url(#jp-grad)"
            strokeWidth="6"
            strokeLinecap="round"
           
            strokeDasharray="1"
            strokeDashoffset="1"
            style={{ transition: "stroke-dashoffset 0.25s linear" }}
          />
        </svg>

        {items.map((it, i) => {
          const [x, y] = NODES[i];
          const on = reached >= i;
          const pos = { left: `${(x / W) * 100}%`, top: `${((y - TOP) / H) * 100}%` } as CSSProperties;
          return (
            <div key={it.slug}>
              {/* big faded step number */}
              <span
                aria-hidden="true"
                style={{ left: `${(x / W) * 100 + 4}%`, top: `${((y - TOP) / H) * 100 - 3}%`, color: it.accent }}
                className={cx(
                  "pointer-events-none absolute -z-0 font-display text-[clamp(6rem,13vw,11rem)] leading-none opacity-0 transition-all duration-1000 ease-out",
                  on && "-translate-y-2 opacity-[0.1]"
                )}
              >
                {i + 1}
              </span>

              {/* node */}
              <Link
                href={`/apps/${it.slug}`}
                aria-label={`${it.verb}, with ${it.name}`}
                style={{ ...pos, ["--accent" as string]: it.accent } as CSSProperties}
                className={cx(
                  "group absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-[1.7rem] bg-white p-2 no-underline shadow-[0_18px_40px_-14px_var(--accent)] ring-1 ring-black/5 transition duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110",
                  on ? "scale-100 opacity-100" : "scale-50 opacity-0"
                )}
              >
                {on && <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-[1.7rem] bg-[var(--accent)]/20 [animation-iteration-count:2]" />}
                {it.mark}
              </Link>

              {/* text */}
              <Link
                href={`/apps/${it.slug}`}
                style={{ ...({ left: `${(x / W) * 100}%`, top: `calc(${((y - TOP) / H) * 100}% + 62px)` } as CSSProperties), ["--accent" as string]: it.accent } as CSSProperties}
                className={cx(
                  "group absolute z-10 w-[210px] -translate-x-1/2 text-center no-underline transition duration-700 ease-out",
                  on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                )}
              >
                <p className="text-sm font-bold tracking-wide text-[var(--accent)] uppercase">Step {STEP[i]}</p>
                <h3 className="mt-0.5 font-display text-[clamp(1.4rem,2.1vw,2rem)] leading-tight tracking-[-0.01em] text-ink">{it.verb}</h3>
                <p className="mx-auto mt-1.5 max-w-[195px] leading-snug font-semibold text-ink-soft">{it.text}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[0.95rem] font-extrabold text-[var(--accent)] transition group-hover:gap-2">
                  with {it.name} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </div>
          );
        })}
      </div>

      {/* ─── Tablet / phone: vertical road ─── */}
      <ol className="relative mx-auto max-w-[560px] space-y-10 lg:hidden">
        <span aria-hidden="true" className="absolute top-6 bottom-6 left-[35px] w-[3px] rounded-full bg-[repeating-linear-gradient(to_bottom,#1b3b3f22_0_6px,transparent_6px_14px)]" />
        {items.map((it, i) => (
          <li key={it.slug} className="relative pl-[92px]">
            <Link href={`/apps/${it.slug}`} style={{ ["--accent" as string]: it.accent } as CSSProperties} className="group block no-underline">
              <span className="absolute top-0 left-0 rounded-[1.5rem] bg-white p-1.5 shadow-[0_14px_30px_-12px_var(--accent)] ring-1 ring-black/5">{it.mark}</span>
              <p className="text-xs font-bold tracking-wide text-[var(--accent)] uppercase">Step {STEP[i]}</p>
              <h3 className="font-display text-[1.9rem] leading-tight text-ink">{it.verb}</h3>
              <p className="mt-1 leading-snug font-semibold text-ink-soft">{it.text}</p>
              <span className="mt-2 inline-flex items-center gap-1 font-extrabold text-[var(--accent)]">
                with {it.name} <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
