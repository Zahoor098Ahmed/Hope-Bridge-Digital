"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Smoothly counts up from 0 to the target stat value like a digital timer every time
 * the section enters the viewport, and resets when scrolled out.
 */
export function AnimatedCounter({ value, duration = 1200 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";
  const zeroText = `${(0).toFixed(decimals)}${suffix}`;

  const [display, setDisplay] = useState<string>(value);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || document.documentElement.dataset.calm === "true") {
      setDisplay(value);
      return;
    }

    let raf = 0;

    const startCount = () => {
      if (raf) window.cancelAnimationFrame(raf);
      const start = performance.now();

      const tick = (now: number) => {
        if (document.documentElement.dataset.calm === "true") {
          setDisplay(value);
          return;
        }
        const elapsed = now - start;
        const t = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        setDisplay(`${current.toFixed(decimals)}${suffix}`);

        if (t < 1) {
          raf = window.requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      raf = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting;
        if (visible) {
          startCount();
        } else {
          if (raf) window.cancelAnimationFrame(raf);
          setDisplay(zeroText);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [value, duration, target, decimals, suffix, zeroText]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {display}
    </span>
  );
}
