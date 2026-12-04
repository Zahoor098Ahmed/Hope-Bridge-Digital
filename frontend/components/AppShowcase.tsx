"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { accent, type AppInfo } from "@/lib/apps";
import { AppMark } from "./AppMark";
import { AppPhonePair } from "./Mockups";
import { StoreBadges } from "./StoreBadges";
import { ButtonLink, CheckList, cx, emClass } from "./ui";

const PIN_TOP = 100; // px: where the pinned stage sticks under the fixed header
const SCROLL_PER_CARD = 0.9; // viewport heights of scrolling for each card change

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (t: number) => t * t * (3 - 2 * t); // smoothstep

/**
 * Pinned card deck (desktop): the stage stays put while scrolling plays the cards in order,
 * first -> second -> third -> fourth. Each new card rises over the previous one, which shrinks
 * and dims behind it. On smaller screens the cards simply stack down the page.
 */
export function AppShowcase({ apps }: { apps: AppInfo[] }) {
  const n = apps.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const revealed = new Set<number>();
    let raf = 0;
    let smooth = 0; // damped progress, so motion never looks steppy
    let last = 0;
    let running = false;
    let visible = false;

    const flat = () => {
      cardRefs.current.forEach((c) => {
        if (!c) return;
        c.style.transform = c.style.zIndex = "";
        const o = c.querySelector<HTMLElement>("[data-dim]");
        if (o) o.style.opacity = "0";
      });
    };

    const frame = () => {
      raf = 0;
      if (!mq.matches) {
        flat();
        running = false;
        return;
      }
      const vh = window.innerHeight;
      const rect = track.getBoundingClientRect();
      const target = clamp((PIN_TOP - rect.top) / (vh * SCROLL_PER_CARD), 0, n - 1);
      const now = performance.now();
      const dt = Math.min(64, last ? now - last : 16);
      last = now;
      // frame-rate independent easing: same feel on 60Hz and 120Hz screens
      smooth += (target - smooth) * (1 - Math.exp(-dt / 90));
      if (Math.abs(target - smooth) < 0.0004) smooth = target;
      const p = smooth;

      for (let i = 0; i < n; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        // how far card i has risen into place (card 0 is always there)
        const enter = i === 0 ? 1 : ease(clamp(p - (i - 1)));
        // how deeply later cards have buried it
        let depth = 0;
        for (let k = i + 1; k < n; k++) depth += ease(clamp(p - (k - 1)));
        const rise = (1 - enter) * (vh * 0.92);
        card.style.zIndex = String(i + 1);
        card.style.transform = `translate3d(0, ${(rise - depth * 14).toFixed(2)}px, 0) scale(${(1 - depth * 0.05).toFixed(4)})`;
        const dim = card.querySelector<HTMLElement>("[data-dim]");
        if (dim) dim.style.opacity = String(Math.min(0.5, depth * 0.1).toFixed(3));

        // content rises in as the card arrives
        if (!revealed.has(i) && (i === 0 ? rect.top < vh * 0.8 : enter > 0.35)) {
          revealed.add(i);
          delete card.dataset.pending;
        }
      }
      // progress dots
      dotRefs.current.forEach((d, i) => {
        if (!d) return;
        const on = clamp(1 - Math.abs(p - i));
        d.style.width = `${8 + on * 24}px`;
        d.style.opacity = String(0.25 + on * 0.75);
      });

      if (visible || Math.abs(target - smooth) > 0.0004) raf = requestAnimationFrame(frame);
      else {
        running = false;
        last = 0;
      }
    };

    const kick = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    // Hide each card's content (desktop, motion allowed) until it arrives.
    const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && document.documentElement.dataset.calm !== "true";
    if (mq.matches && motionOK) {
      cardRefs.current.forEach((c, i) => {
        if (c && i >= 0) c.dataset.pending = "";
      });
    } else {
      cardRefs.current.forEach((_, i) => revealed.add(i));
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) kick();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(track);
    const onScroll = () => kick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    kick();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

  return (
    <div
      ref={trackRef}
      style={{ "--track": `calc(max(620px, 100vh - ${PIN_TOP + 20}px) + ${(n - 1) * SCROLL_PER_CARD * 100}vh + 40px)` } as CSSProperties}
      className="lg:h-[var(--track)]"
    >
      <div
        style={{ top: PIN_TOP }}
        className="flex flex-col gap-6 lg:sticky lg:block lg:h-[max(620px,calc(100vh-120px))] lg:[perspective:1800px]"
      >
        {apps.map((app, i) => (
          <article
            key={app.slug}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            id={`app-${app.slug}`}
            style={accent(app.accent)}
            aria-label={app.name}
            className="relative grid origin-top overflow-hidden rounded-[2rem] border border-line bg-surface shadow-lift [backface-visibility:hidden] will-change-transform md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:absolute lg:inset-0 lg:rounded-[2.4rem]"
          >
            {/* dims the card as later cards bury it (cheaper than a filter) */}
            <span data-dim aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 bg-[#1b1530] opacity-0" />
            {/* number, like the reference "(02)" */}
            <span aria-hidden="true" className="absolute top-5 right-6 z-20 font-display text-xl text-ink/30 sm:text-2xl">
              ({String(i + 1).padStart(2, "0")})
            </span>

            <div className="flex min-w-0 flex-col p-6 sm:p-9 lg:justify-center 2xl:p-12">
              <div className="rise mb-5 flex items-center gap-3" style={d(0)}>
                <AppMark app={app} size="sm" />
                <span className="text-sm font-semibold text-muted">{app.category}</span>
              </div>
              <h3 className="rise mb-4 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] leading-[1.02] tracking-[-0.02em]" style={d(90)}>
                {app.name}
                <span className="mt-1 block text-[0.6em] leading-tight">
                  <span className={emClass}>{app.tagline}</span>
                </span>
              </h3>
              <p className="rise mb-5 max-w-[52ch] text-ink-soft text-pretty" style={d(180)}>
                {app.summary}
              </p>
              <div className="rise" style={d(270)}>
                <CheckList items={app.highlights} className="mb-6" />
              </div>
              <div className="rise" style={d(360)}>
                <StoreBadges app={app} className="mb-5 grid! grid-cols-2 gap-2! [&>*]:min-w-0 [&>*]:gap-1.5 [&>*]:px-2 [&>*>svg]:size-5 [&>*>svg]:shrink-0 [&>*>span:last-child]:right-0" />
                <div className="flex flex-wrap items-stretch gap-2">
                  <ButtonLink href={`/apps/${app.slug}`} variant="accent" className="min-w-0 gap-1.5! whitespace-normal! py-2 pl-4! text-center text-sm!">
                    Explore {app.name}
                  </ButtonLink>
                  <ButtonLink href={`/apps/${app.slug}#try`} variant="ghost" className="shrink-0 px-4! text-sm!">
                    Try it live
                  </ButtonLink>
                </div>
              </div>
            </div>

            {/* stage: tinted by the app colour */}
            <div className="relative isolate flex min-h-[340px] items-center justify-center overflow-hidden bg-accent-soft px-2 py-6 sm:min-h-[480px] sm:px-3 lg:min-h-0">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-24 -z-10 size-[420px] rounded-full bg-accent/25 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -top-16 -left-10 -z-10 size-[260px] rounded-full bg-white/50 blur-3xl" />
              <div className="rise rise-phone w-full" style={d(220)}>
                <AppPhonePair slug={app.slug} size="large" />
              </div>
            </div>
          </article>
        ))}

        {/* progress dots (desktop) */}
        <div aria-hidden="true" className="pointer-events-none absolute bottom-4 left-1/2 z-50 hidden -translate-x-1/2 gap-2 lg:flex">
          {apps.map((a, i) => (
            <span
              key={a.slug}
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              style={{ backgroundColor: a.accent, width: 8, opacity: 0.25 }}
              className="h-2 rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
