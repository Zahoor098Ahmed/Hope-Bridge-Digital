"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Loads a CSS background image only when the element is about to scroll into view,
 *  so big decorative images never compete with the hero for bandwidth on first load. */
export function LazyBg({ src, className, style, children }: { src: string; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const load = () => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        el.style.backgroundImage = `url(${src})`;
        el.style.opacity = "1";
      };
      img.src = src;
    };
    if (!("IntersectionObserver" in window)) return load();
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          load();
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);
  return (
    <div ref={ref} aria-hidden="true" style={{ opacity: 0, transition: "opacity .6s ease", ...style }} className={className}>
      {children}
    </div>
  );
}
