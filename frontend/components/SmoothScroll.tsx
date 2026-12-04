"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Inertial smooth scrolling for the whole site, with eased in-page anchor jumps. Off for reduced motion / calm mode. */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || document.documentElement.dataset.calm === "true") return;

    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Calm mode toggled on later: stop smoothing.
    const onCalm = () => {
      if (document.documentElement.dataset.calm === "true") lenis.stop();
      else lenis.start();
    };
    window.addEventListener("hb-calm-toggle", onCalm);

    // In-page anchors (#id or /#id while on "/"): glide to the section, honouring its scroll-margin.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash || url.hash === "#") return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target, { offset: -margin, duration: 1.4 });
      history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hb-calm-toggle", onCalm);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
