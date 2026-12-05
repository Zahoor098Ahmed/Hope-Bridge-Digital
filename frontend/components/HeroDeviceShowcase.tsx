"use client";

import { useEffect, useRef, useState } from "react";
import {
  Network,
  Sparkles,
  Video,
  Volume2,
} from "lucide-react";
import {
  AngelTalkPhone,
  BloomLearnPhone,
  NexiaBridgePhone,
} from "./Mockups";
import { cx } from "./ui";

interface AppItem {
  slug: string;
  name: string;
  category: string;
  highlight: string;
  icon: typeof Video;
  accent: string;
}

const heroApps: AppItem[] = [
  {
    slug: "angel-talk",
    name: "Angel Talk",
    category: "Bilingual AAC Speech",
    highlight: "Visual Symbol Tiles, Sentence Builder & Native Voice",
    icon: Volume2,
    accent: "#7a5af5",
  },
  {
    slug: "bloomlearn",
    name: "BloomLearn",
    category: "Video Chapter Lessons",
    highlight: "Science, Math & English, Taught in Short Video Stages",
    icon: Video,
    accent: "#18a57b",
  },
  {
    slug: "nexia-bridge",
    name: "Nexia Bridge",
    category: "Unified Care Platform",
    highlight: "8 Role-Based Portals for Parents, Therapists & Teachers",
    icon: Network,
    accent: "#4b52d6",
  },
];

export function HeroDeviceShowcase() {
  const [active, setActive] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);
  const sunRef = useRef<HTMLDivElement | null>(null);
  const phonesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let target = 0;
    let raf = 0;

    // The sun may rise only as far as the hero buttons, on every screen size.
    // btnTop = how far above the stage the buttons sit (px, negative).
    let btnTop = -170;
    // After the intro sunset the sun is parked low; from then on scrolling raises and lowers it.
    let settled = false;
    const measure = () => {
      const sun = sunRef.current;
      const stage = sun?.parentElement?.parentElement;
      const cta = document.querySelector<HTMLElement>(".hi-cta");
      if (!sun || !stage || !cta) return;
      const t = cta.getBoundingClientRect().top - stage.getBoundingClientRect().top;
      // The buttons animate in; ignore a reading taken while they are still shifted.
      if (Number.isFinite(t) && t < 0) btnTop = t;
    };

    const applyTransforms = (p: number) => {
      const sun = sunRef.current;
      const stage = sun?.parentElement?.parentElement;
      if (sun && stage) {
        // Rim of the sun: starts a little below the buttons, ends just above them (never higher).
        // Once the intro has finished it rests low (34% of the stage, same as the end of the sunset)
        // and scrolling down lifts it all the way up to the buttons.
        const parked = settled ? (1 - p) * 0.34 * stage.offsetHeight : 0;
        const rimTop = btnTop - 28 + (1 - p) * 40 + parked;
        const ty = rimTop - (stage.offsetHeight - sun.offsetHeight);
        sun.style.transform = `translateX(-50%) translateY(${ty}px)`;
      }
      const phonesY = -p * 18; // 0px -> -18px
      if (phonesRef.current) {
        phonesRef.current.style.transform = `translateY(${phonesY}px)`;
      }
    };

    const tick = () => {
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.001) {
        current = target;
        applyTransforms(current);
        raf = 0;
        return;
      }
      applyTransforms(current);
      raf = window.requestAnimationFrame(tick);
    };

    const syncTarget = () => {
      if (prefersReduced || document.documentElement.dataset.calm === "true") {
        target = 0;
        current = 0;
        applyTransforms(0);
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        return;
      }
      target = Math.min(1, Math.max(0, window.scrollY / 520));
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const remeasure = () => { measure(); applyTransforms(current); };
    const wrap = sunRef.current?.parentElement ?? null;
    const onIntroEnd = (e: AnimationEvent) => {
      if (e.animationName !== "sun-rise" || !wrap) return;
      // Hand the parked position over to the scroll code without a visible jump.
      settled = true;
      wrap.style.animation = "sun-breathe 6s ease-in-out infinite";
      wrap.style.transform = "none";
      wrap.style.opacity = "1";
      applyTransforms(current);
    };
    wrap?.addEventListener("animationend", onIntroEnd);
    measure();
    syncTarget();
    const late = window.setTimeout(remeasure, 4500);
    window.addEventListener("resize", remeasure);
    window.addEventListener("scroll", syncTarget, { passive: true });
    window.addEventListener("hb-calm-toggle", syncTarget);
    return () => {
      window.clearTimeout(late);
      wrap?.removeEventListener("animationend", onIntroEnd);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("scroll", syncTarget);
      window.removeEventListener("hb-calm-toggle", syncTarget);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Gentle auto-rotation: pauses on hover/focus, when the tab is hidden, and for reduced-motion / calm mode.
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReduced) return;
    const id = window.setInterval(() => {
      if (document.hidden || document.documentElement.dataset.calm === "true") return;
      setActive((a) => (a + 1) % heroApps.length);
      setPulseKey((k) => k + 1);
    }, 8000);
    return () => window.clearInterval(id);
  }, [paused, active]);

  const selectApp = (idx: number) => {
    setActive(idx);
    setPulseKey((k) => k + 1);
  };

  const activeApp = heroApps[active];
  const ActiveIcon = activeApp.icon;

  return (
    <div
      className="relative mx-auto w-full max-w-[1440px]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Wide 3D Phones Stage with True Semi-Circle Rising Sun */}
      <div className="relative isolate mx-auto flex h-[470px] w-full items-start justify-center pt-0 sm:h-[600px] sm:pt-1 md:h-[690px] [clip-path:inset(-400px_-50vw_0_-50vw)]">
        {/* Scroll-animated semi-circle rising sun (lerp-smoothed via ref for 0 hydration mismatch) */}
        <div aria-hidden="true" className="sun-rise pointer-events-none absolute inset-0 -z-10">
        <div
          ref={sunRef}
          aria-hidden="true"
          style={{
            transform: "translateX(-50%) translateY(45%)",
          }}
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 aspect-square w-[130%] max-w-[2000px] rounded-full border-2 border-[#fff3a8]/85 bg-linear-to-b from-[#ffe45e]/92 via-[#ff9e64]/82 to-[#ff6b4a]/65 will-change-transform"
        >
          {/* Subtle inner sunlit halo ring */}
          <div className="absolute inset-4 rounded-full border border-white/35 bg-radial from-[#fff9c4]/30 via-transparent to-transparent" />
        </div>
        </div>

        {/* 3D Fanned Mobiles Track with smooth counter-parallax */}
        <div
          ref={phonesRef}
          style={{ transform: "translateY(0px)" }}
          className="relative flex h-full w-full items-start justify-center will-change-transform [perspective:1600px]"
        >
          {heroApps.map((item, idx) => {
            const count = heroApps.length;
            let diff = (idx - active) % count;
            if (diff > count / 2) diff -= count;
            if (diff < -count / 2) diff += count;

            const isCenter = diff === 0;
            const isLeft = diff === -1;
            const isRight = diff === 1;

            let positionClass = "";
            if (isCenter) {
              positionClass =
                "z-30 translate-x-0 -translate-y-1 rotate-0 rotate-y-0 scale-[0.9] opacity-100 sm:scale-[1.1] md:scale-[1.22]";
            } else if (isLeft) {
              positionClass =
                "z-20 -translate-x-[115px] translate-y-6 -rotate-[3deg] rotate-y-[24deg] scale-[0.68] sm:-translate-x-[235px] sm:translate-y-8 sm:scale-[0.94] md:-translate-x-[380px] lg:-translate-x-[450px] md:scale-[1.04] cursor-pointer";
            } else if (isRight) {
              positionClass =
                "z-20 translate-x-[115px] translate-y-6 rotate-[3deg] -rotate-y-[24deg] scale-[0.68] sm:translate-x-[235px] sm:translate-y-8 sm:scale-[0.94] md:translate-x-[380px] lg:translate-x-[450px] md:scale-[1.04] cursor-pointer";
            }

            return (
              <div
                key={item.slug}
                onClick={() => !isCenter && selectApp(idx)}
                style={{ "--k": idx } as React.CSSProperties}
                className={cx(
                  "phone-in group/side absolute top-0 origin-top transition-[translate,rotate,scale,transform,opacity,filter] duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] select-none will-change-transform calm:transition-none",
                  positionClass
                )}
                role={isCenter ? "region" : "button"}
                tabIndex={!isCenter ? 0 : undefined}
                onKeyDown={(event) => {
                  if (event.target === event.currentTarget && !isCenter && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    selectApp(idx);
                  }
                }}
                aria-label={isCenter ? `Active interactive demo: ${item.name}` : `Switch to ${item.name}`}
                title={!isCenter ? `Click to view ${item.name}` : undefined}
              >
                {/* Luminous activation halo when phone becomes active */}
                {isCenter && (
                  <div
                    key={`halo-${pulseKey}`}
                    aria-hidden="true"
                    style={{
                      boxShadow: `0 24px 64px -12px ${item.accent}66, 0 0 0 4px ${item.accent}25`,
                    }}
                    className="pointer-events-none absolute -inset-1 -z-10 rounded-[54px] motion-safe:animate-fade-up calm:animate-none"
                  />
                )}

                {/* Click overlay on side/back phones */}
                {!isCenter && (
                  <div className="group/card absolute inset-0 z-40 flex items-start justify-center rounded-[50px] bg-slate-900/5 pt-6 transition duration-300 hover:bg-transparent">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#1b3b3f] opacity-0 shadow-soft transition duration-200 group-hover/card:opacity-100">
                      Click to open
                    </span>
                  </div>
                )}

                <div
                  className={cx(
                    "transition-[filter] duration-500 ease-out calm:transition-none",
                    isCenter && "motion-safe:animate-pop-center calm:animate-none",
                    !isCenter && "[filter:brightness(0.96)] group-hover/side:[filter:none]"
                  )}
                  inert={!isCenter}
                >
                  {item.slug === "bloomlearn" && <BloomLearnPhone />}
                  {item.slug === "angel-talk" && <AngelTalkPhone showLanguageSwitch />}
                  {item.slug === "nexia-bridge" && <NexiaBridgePhone />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* App Switcher Pills & Dynamic Highlight */}
      <div className="relative z-40 mt-4 flex flex-col items-center gap-2.5 px-2">
        <div
          role="tablist"
          aria-label="Select hero app"
          className="flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-line bg-surface/95 p-1.5 shadow-soft backdrop-blur-md sm:gap-1.5"
        >
          {heroApps.map((item, idx) => {
            const isSelected = active === idx;
            return (
              <button
                key={item.slug}
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectApp(idx)}
                style={isSelected ? { backgroundColor: item.accent } : undefined}
                className={cx(
                  "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition-all duration-300 sm:min-h-10 sm:px-3.5 sm:text-sm",
                  isSelected
                    ? "text-white shadow-sm"
                    : "text-ink-soft hover:bg-bg-alt hover:text-ink"
                )}
              >
                {isSelected && <Sparkles size={13} aria-hidden="true" />}
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 text-center text-xs font-semibold text-ink-soft sm:text-sm">
          <ActiveIcon size={14} style={{ color: activeApp.accent }} className="shrink-0" aria-hidden="true" />
          <span aria-live="polite">
            <strong className="text-ink">{activeApp.name}</strong> — {activeApp.highlight}
          </span>
        </div>
      </div>
    </div>
  );
}
