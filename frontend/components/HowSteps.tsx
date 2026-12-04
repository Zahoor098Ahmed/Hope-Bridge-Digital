"use client";

import { useEffect, useRef, useState } from "react";

const PALETTE = ["#fdeeb4", "#b3fbff", "#fde1f8", "#7dffd0", "#e4deff"];
const INK = "#10201f";

export function HowSteps({ steps, accent = "#7a5af5" }: { steps: { title: string; text: string }[]; accent?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0); // 0..1 scroll progress through the block
  const [still, setStill] = useState(false);

  useEffect(() => {
    const calm = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.calm === "true";
    if (calm()) {
      setStill(true);
      setP(1);
      return;
    }
    let raf = 0;
    let cur = 0;
    let last = 0;
    let near = false;

    const targetOf = () => {
      const el = ref.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.2)));
    };
    // Runs only while the value is still easing toward its target, then stops (no idle work).
    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const target = targetOf();
      cur += (target - cur) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - cur) < 0.002) {
        cur = target;
        setP(cur);
        raf = 0;
        last = 0;
        return;
      }
      setP(cur);
      raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (near && !raf) raf = requestAnimationFrame(tick);
    };

    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near) kick();
      },
      { rootMargin: "200px 0px" },
    );
    if (el) io.observe(el);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const n = steps.length;
  return (
    <ol ref={ref} className="relative grid gap-6 md:gap-5" style={{ gridTemplateColumns: undefined }}>
      {/* connector: horizontal on md+, vertical on mobile */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[29px] top-6 bottom-6 w-[3px] rounded-full bg-[#10201f]/12 md:hidden">
        <div className="w-full rounded-full" style={{ height: `${p * 100}%`, background: accent }} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-[34px] right-[16%] left-[16%] hidden h-[3px] rounded-full bg-[#10201f]/12 md:block">
        <div className="h-full rounded-full" style={{ width: `${p * 100}%`, background: accent }} />
      </div>
      <div className="grid gap-6 md:grid-cols-3 md:gap-5" style={{ gridColumn: "1 / -1" }}>
        {steps.map((s, i) => {
          const start = i / n;
          const t = still ? 1 : Math.min(1, Math.max(0, (p - start * 0.85) / 0.22));
          return (
            <li
              key={s.title}
              style={{
                backgroundColor: PALETTE[i % PALETTE.length],
                opacity: 0.25 + 0.75 * t,
                transform: `translateY(${(1 - t) * 36}px) scale(${0.94 + 0.06 * t}) rotate(${(i % 2 ? 1 : -1) * (1 - t) * 2 + (i % 2 ? 0.5 : -0.5) * t}deg)`,
              }}
              className="group relative rounded-[28px] border-2 p-7 pt-9 shadow-[5px_5px_0_#10201f] transition-shadow duration-300 will-change-transform hover:shadow-[8px_9px_0_#10201f] sm:p-8 sm:pt-10 [border-color:#10201f]"
            >
              <span
                className="absolute -top-5 left-6 grid size-14 place-items-center rounded-full border-2 font-display text-2xl text-white shadow-[3px_3px_0_#10201f] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 [border-color:#10201f]"
                style={{ background: accent, transform: `scale(${0.6 + 0.4 * t})` }}
              >
                {i + 1}
              </span>
              <h3 className="mb-2 font-display text-[1.5rem] leading-tight" style={{ color: INK }}>{s.title}</h3>
              <p className="font-medium leading-relaxed" style={{ color: "#1b3b3f" }}>{s.text}</p>
            </li>
          );
        })}
      </div>
    </ol>
  );
}
