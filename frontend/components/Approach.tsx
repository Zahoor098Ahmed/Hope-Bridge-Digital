"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Compass, Eye, HandHeart, Handshake, Heart, Languages, Leaf, LockKeyhole, ShieldCheck } from "lucide-react";
import { Kicker, cx } from "./ui";

const icons = { leaf: Leaf, compass: Compass, hand: HandHeart, languages: Languages, handshake: Handshake, lock: LockKeyhole };

export type Principle = { icon: keyof typeof icons; title: string; text: string };

const COLORS = ["#fde1f8", "#7dffd0", "#fdeeb4", "#b3fbff", "#ffdcc7", "#e4deff"];
const INKS = ["#d6479b", "#0f9d74", "#c78a00", "#0c8fa3", "#e0663a", "#6b4fe0"];
const TILT = [-1.8, 1.4, -1, 1.8, -1.4, 1];

// The sentence, split so "everything" can carry the coral highlight.
const LEAD = "We design for the child who notices";
const HERO_WORD = "everything";
const REST = "— the sound, the colour, the change. So every screen asks one question.";

const checks = [
  { label: "Safe", icon: ShieldCheck, tint: "#18a57b" },
  { label: "Clear", icon: Eye, tint: "#2f9bff" },
  { label: "Kind", icon: Heart, tint: "#ff6b4a" },
];

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

export function Approach({ principles }: { principles: Principle[] }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [popped, setPopped] = useState(false);
  const [check, setCheck] = useState(0);

  // Words light up one by one as the statement scrolls through the screen.
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.calm === "true";
    if (reduced) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.88 - r.top) / (vh * 0.62 + r.height * 0.5));
      const f = p * (words.length + 4);
      words.forEach((w, i) => {
        w.style.opacity = String(0.16 + 0.84 * clamp(f - i));
      });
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
  }, []);

  // Sticker board pops in once it is on screen.
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.calm === "true") {
      setPopped(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPopped(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Safe → Clear → Kind highlight cycles.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setCheck((c) => (c + 1) % checks.length), 1700);
    return () => window.clearInterval(id);
  }, []);

  const split = (s: string) => s.split(" ").map((w, i, a) => (
    <span key={i}>
      <span data-w className="inline-block transition-opacity duration-300 ease-out" style={{ opacity: 0.16 }}>{w}</span>
      {i < a.length - 1 ? " " : ""}
    </span>
  ));

  return (
    <>
      {/* Manifesto */}
      <div className="mx-auto mb-10 max-w-[1500px] text-center md:mb-14">
        <Kicker index="05" className="justify-center text-ink-soft">
          Our approach
        </Kicker>
        <p ref={textRef} className="font-display text-[clamp(1.7rem,2.75vw,3.1rem)] leading-[1.12] tracking-[0.01em] text-balance text-ink">
          {split(LEAD)}{" "}
          <span className="text-brand squiggle [box-decoration-break:clone]">
            <span data-w className="inline-block transition-opacity duration-300" style={{ opacity: 0.16 }}>{HERO_WORD}</span>
          </span>{" "}
          {split(REST)}
        </p>
      </div>

      {/* The one question */}
      <div className="mx-auto mb-14 flex flex-wrap items-center justify-center gap-3 md:mb-20" aria-label="Will this feel safe, clear and kind?">
        {checks.map(({ label, icon: Icon, tint }, i) => {
          const on = check === i;
          return (
            <span
              key={label}
              style={{ ["--t" as string]: tint } as CSSProperties}
              className={cx(
                "inline-flex items-center gap-2.5 rounded-full py-2 pr-6 pl-2 font-display text-[1.4rem] ring-1 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:text-[1.7rem]",
                on ? "-translate-y-1 scale-110 bg-[var(--t)] text-white shadow-[0_16px_30px_-12px_var(--t)] ring-transparent" : "bg-white text-ink ring-black/5"
              )}
            >
              <span className={cx("grid size-9 place-items-center rounded-full transition-colors duration-500 sm:size-10", on ? "bg-white/25 text-white" : "bg-[color-mix(in_srgb,var(--t)_16%,white)] text-[var(--t)]")}>
                <Icon size={19} aria-hidden="true" />
              </span>
              {label}
            </span>
          );
        })}
      </div>

      {/* Sticker board */}
      <div ref={gridRef} className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {principles.map((p, i) => {
          const Icon = icons[p.icon];
          return (
            <article
              key={p.title}
              style={{
                backgroundColor: COLORS[i % COLORS.length],
                transitionDelay: `${i * 90}ms`,
                ["--tilt" as string]: `${TILT[i % TILT.length]}deg`,
                ["--ink" as string]: INKS[i % INKS.length],
              } as CSSProperties}
              className={cx(
                "group relative rounded-[2.4rem] p-7 text-[#10201f] transition-all duration-[900ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:z-10 hover:-translate-y-2 hover:!rotate-0 hover:shadow-lift sm:p-8",
                popped ? "translate-y-0 scale-100 rotate-[var(--tilt)] opacity-100" : "translate-y-12 scale-90 rotate-0 opacity-0"
              )}
            >
              {/* tape */}
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 rounded-[4px] bg-white/70 shadow-sm ring-1 ring-black/5 backdrop-blur-sm" />
              <span aria-hidden="true" className="absolute top-6 right-7 font-display text-[3.2rem] leading-none text-[#10201f]/12">0{i + 1}</span>

              <span
                aria-hidden="true"
                className="mb-6 grid size-16 place-items-center rounded-[1.4rem] bg-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                style={{ color: INKS[i % INKS.length] }}
              >
                <Icon size={30} strokeWidth={1.9} />
              </span>
              <h3 className="mb-2.5 font-display text-[1.7rem] leading-tight tracking-[0.01em] sm:text-[1.9rem]">{p.title}</h3>
              <p className="max-w-[40ch] leading-snug font-semibold text-[#10201f]/72">{p.text}</p>
              <span aria-hidden="true" className="mt-6 block h-1.5 w-12 rounded-full bg-[var(--ink)] transition-all duration-500 group-hover:w-24" />
            </article>
          );
        })}
      </div>
    </>
  );
}
