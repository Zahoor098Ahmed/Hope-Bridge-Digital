"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, GraduationCap, HeartHandshake, Menu, Mic, SpellCheck, Moon, Sprout, Sun, Target, Volume2, X } from "lucide-react";
import { Brand } from "./Brand";
import { CartButton } from "./CartProvider";
import { ArrowChip, buttonClass, cx } from "./ui";

const appItems = [
  { href: "/apps/angel-talk", label: "Angel Talk", text: "Bilingual speech & AAC", icon: Volume2, accent: "#7a5af5" },
  { href: "/apps/bloomlearn", label: "BloomLearn", text: "Video chapter lessons", icon: Sprout, accent: "#18a57b" },
  { href: "/apps/bloom-focus", label: "Bloom Focus", text: "Attention & focus games", icon: Target, accent: "#f08a24" },
  { href: "/apps/nexia-bridge", label: "Nexia Bridge", text: "One shared care team", icon: HeartHandshake, accent: "#4b52d6" },
  { href: "/apps/angel-artic", label: "Angel Artic", text: "Speech sound practice", icon: Mic, accent: "#ff6b57" },
  { href: "/apps/spell-pals", label: "Spell Pals", text: "Spelling & reading", icon: SpellCheck, accent: "#3d7bf0" },
  { href: "/apps/kids-learning", label: "Kids Learning App", text: "English, Maths & Science", icon: GraduationCap, accent: "#6d5de8" },
];

// Top-level tabs: the first one opens the Apps dropdown, the rest are sections of the landing page.
const links = [
  { href: "/#apps", label: "Apps", section: "apps", dropdown: true },
  { href: "/#shop", label: "Shop", section: "shop", dropdown: false },
  { href: "/#benefits", label: "Why us", section: "benefits", dropdown: false },
  { href: "/#approach", label: "Approach", section: "approach", dropdown: false },
  { href: "/#who", label: "Who we serve", section: "who", dropdown: false },
  { href: "/#promise", label: "Promise", section: "promise", dropdown: false },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // null until the saved preference is read, so the first render never overwrites it.
  const [calm, setCalm] = useState<boolean | null>(null);
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [appsOpen, setAppsOpen] = useState(false);
  const [mobileAppsOpen, setMobileAppsOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const listRef = useRef<HTMLUListElement | null>(null);

  const activeIdx = pathname?.startsWith("/apps/")
    ? 0
    : pathname === "/" && section
      ? links.findIndex((l) => l.section === section)
      : -1;

  const measureTab = useCallback((idx: number | null) => {
    if (idx === null || idx < 0) {
      setPill((p) => ({ ...p, opacity: 0 }));
      return;
    }
    const el = tabRefs.current[idx];
    const list = listRef.current;
    if (!el || !list) return;
    // Measure against the list itself (each tab sits in a positioned <li>, so offsetLeft would be wrong).
    const a = el.getBoundingClientRect();
    const b = list.getBoundingClientRect();
    // The page is scaled with CSS zoom on 1280-1399px screens; bounding boxes are in screen pixels,
    // so convert back to the list's own pixels or the pill lands left of and narrower than its link.
    const k = list.offsetWidth ? b.width / list.offsetWidth : 1;
    setPill({ left: (a.left - b.left) / k, width: a.width / k, opacity: 1 });
  }, []);

  useEffect(() => {
    measureTab(hoveredIdx ?? (activeIdx >= 0 ? activeIdx : null));
  }, [hoveredIdx, activeIdx, measureTab]);

  useEffect(() => {
    const again = () => measureTab(hoveredIdx ?? (activeIdx >= 0 ? activeIdx : null));
    document.fonts?.ready.then(again);
  }, [hoveredIdx, activeIdx, measureTab]);

  useEffect(() => {
    const onResize = () => measureTab(hoveredIdx ?? (activeIdx >= 0 ? activeIdx : null));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [hoveredIdx, activeIdx, measureTab]);

  useEffect(() => {
    setCalm(document.documentElement.dataset.calm === "true");
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    const onToggle = () => setCalm((c) => !c);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("hb-calm-toggle", onToggle);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("hb-calm-toggle", onToggle);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (calm === null) return;
    document.documentElement.dataset.calm = String(calm);
    try {
      localStorage.setItem("hb-calm", String(calm));
    } catch {}
  }, [calm]);

  useEffect(() => {
    if (theme === null) return;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("hb-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    setOpen(false);
    setAppsOpen(false);
  }, [pathname]);

  // Scroll-spy: highlight the tab for the landing-page section currently in view.
  useEffect(() => {
    if (pathname !== "/") {
      setSection(null);
      return;
    }
    const els = links.map((l) => document.getElementById(l.section)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setSection(visible.target.id);
        else if (window.scrollY < 200) setSection(null);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!appsOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAppsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [appsOpen]);

  const isDark = theme === "dark";
  const overHero = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        overHero ? "bg-transparent" : "bg-surface/90 shadow-soft backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-[70px] w-full max-w-[1920px] items-center justify-between gap-3 px-3 sm:h-[76px] sm:px-8 lg:h-[82px] lg:gap-4 lg:px-[80px] xl:gap-6">
        <Brand onDark={overHero} accent={overHero ? "#ffe45e" : "#ee5a33"} />

        {/* Desktop nav with smooth sliding indicator pill */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul
            ref={listRef}
            onMouseLeave={() => setHoveredIdx(null)}
            className="relative flex items-center gap-0.5 py-1 xl:gap-1"
          >
            {/* Animated sliding pill */}
            <span
              aria-hidden="true"
              style={{
                left: pill.left,
                width: pill.width,
                opacity: pill.opacity,
              }}
              className={cx(
                "pointer-events-none absolute top-1 bottom-1 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] calm:transition-none motion-reduce:transition-none",
                hoveredIdx === null && activeIdx >= 0
                  ? overHero
                    ? "bg-white/25"
                    : "bg-ink shadow-xs"
                  : overHero
                    ? "bg-white/20"
                    : "bg-gold/30"
              )}
            />
            {links.map((l, i) => {
              const active = i === activeIdx;
              const isHighlighted = hoveredIdx !== null ? hoveredIdx === i : active;
              return (
                <li
                  key={l.href}
                  className="relative"
                  onMouseEnter={() => l.dropdown && setAppsOpen(true)}
                  onMouseLeave={() => l.dropdown && setAppsOpen(false)}
                  onBlur={(e) => {
                    if (l.dropdown && !e.currentTarget.contains(e.relatedTarget as Node)) setAppsOpen(false);
                  }}
                >
                  <Link
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    href={l.href}
                    onMouseEnter={() => setHoveredIdx(i)}
                    onFocus={() => {
                      setHoveredIdx(i);
                      if (l.dropdown) setAppsOpen(true);
                    }}
                    onBlur={() => setHoveredIdx(null)}
                    aria-current={active ? "location" : undefined}
                    aria-haspopup={l.dropdown ? "menu" : undefined}
                    aria-expanded={l.dropdown ? appsOpen : undefined}
                    className={cx(
                      "relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-[0.84rem] font-extrabold tracking-wide no-underline transition-colors duration-200 xl:px-4 xl:text-[0.9rem] 2xl:px-4.5",
                      overHero
                        ? isHighlighted
                          ? "text-white"
                          : "text-white/90 hover:text-white"
                        : active && hoveredIdx === null
                          ? "text-bg"
                          : isHighlighted
                            ? "text-ink"
                            : "text-ink-soft hover:text-ink"
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className={cx(
                          "size-1.5 rounded-full transition-colors",
                          hoveredIdx === null ? "bg-gold" : "bg-brand"
                        )}
                      />
                    )}
                    {l.label}
                    {l.dropdown && (
                      <ChevronDown
                        size={14}
                        strokeWidth={3}
                        aria-hidden="true"
                        className={cx("transition-transform duration-300", appsOpen && "rotate-180")}
                      />
                    )}
                  </Link>

                  {l.dropdown && (
                    <div
                      role="menu"
                      aria-label="Our apps"
                      className={cx(
                        "absolute top-full left-1/2 w-[380px] -translate-x-1/2 pt-3 transition-all duration-200 ease-out",
                        appsOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
                      )}
                    >
                      <div className="rounded-3xl border border-line bg-surface p-2.5 text-ink shadow-lift">
                        {appItems.map((a) => {
                          const Icon = a.icon;
                          return (
                            <Link
                              key={a.href}
                              href={a.href}
                              role="menuitem"
                              onClick={() => setAppsOpen(false)}
                              className="group/app flex items-center gap-3.5 rounded-2xl px-3 py-2.5 no-underline transition hover:bg-bg-alt"
                            >
                              <span
                                aria-hidden="true"
                                style={{ backgroundColor: a.accent }}
                                className="grid size-11 shrink-0 place-items-center rounded-[14px] text-white shadow-soft transition-transform duration-300 group-hover/app:scale-105 group-hover/app:-rotate-3"
                              >
                                <Icon size={21} />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[0.95rem] font-extrabold text-ink">{a.label}</span>
                                <span className="block text-[0.8rem] font-semibold text-ink-soft">{a.text}</span>
                              </span>
                              <ArrowChip className="ml-auto size-7 bg-ink/5 text-ink-soft opacity-0 transition group-hover/app:opacity-100" />
                            </Link>
                          );
                        })}
                        <Link
                          href="/#apps"
                          role="menuitem"
                          onClick={() => setAppsOpen(false)}
                          className="mt-1 block rounded-2xl bg-bg-alt px-4 py-2.5 text-center text-[0.85rem] font-extrabold text-ink no-underline transition hover:bg-gold/30"
                        >
                          See all apps
                        </Link>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Theme toggle */}
          <button
            type="button"
            aria-pressed={isDark}
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className={cx(
              "group hidden size-10 cursor-pointer place-items-center rounded-full border transition duration-200 min-[420px]:grid",
              overHero
                ? "border-white/40 bg-white/15 text-white backdrop-blur-sm hover:border-white hover:bg-white/25"
                : "border-line bg-surface/90 text-ink-soft hover:border-ink/25 hover:text-ink"
            )}
          >
            {isDark ? (
              <Sun size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" />
            ) : (
              <Moon size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:-rotate-12" />
            )}
          </button>

          <CartButton onDark={overHero} />

          {/* Modern animated navbar CTA button */}
          <div className="hidden lg:block">
            <Link
              href="/#contact"
              className={buttonClass(
                "sunny",
                "min-h-10.5 px-5 text-[0.88rem] before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-white/45 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-full"
              )}
            >
              <span className="relative z-10">Get in touch</span>
              <ArrowChip className="relative z-10 size-7 bg-[#1b3b3f]/10 text-[#1b3b3f] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-105" />
            </Link>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-linear-to-r from-[#ffe438] to-[#ffd217] text-[#1b3b3f] shadow-[0_6px_16px_-4px_rgb(255_210_23/0.6)] transition duration-200 hover:-translate-y-0.5 active:scale-95 sm:size-11 lg:hidden"
          >
            {open ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cx(
          "absolute inset-x-3 top-[78px] mx-auto max-h-[calc(100dvh-92px)] max-w-[640px] origin-top overflow-y-auto rounded-[28px] border-2 border-line bg-surface/95 p-4 shadow-lift backdrop-blur-xl transition-all duration-200 ease-out sm:inset-x-6 sm:top-[84px] lg:hidden",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <div className="grid gap-1">
          {links.map((l, i) => {
            const active = i === activeIdx;
            const rowClass = cx(
              "flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-lg font-extrabold no-underline transition",
              active ? "bg-ink text-bg" : "text-ink hover:bg-bg-alt"
            );
            const num = (
              <span
                className={cx(
                  "rounded-lg px-2 py-0.5 font-display text-sm",
                  active ? "bg-white/15 text-gold" : "bg-bg-alt text-muted"
                )}
              >
                0{i + 1}
              </span>
            );
            if (l.dropdown) {
              return (
                <div key={l.href}>
                  <button
                    type="button"
                    aria-expanded={mobileAppsOpen}
                    onClick={() => setMobileAppsOpen((o) => !o)}
                    className={cx(rowClass, "cursor-pointer")}
                  >
                    <span className="inline-flex items-center gap-2">
                      {l.label}
                      <ChevronDown
                        size={18}
                        strokeWidth={3}
                        aria-hidden="true"
                        className={cx("transition-transform duration-300", mobileAppsOpen && "rotate-180")}
                      />
                    </span>
                    {num}
                  </button>
                  <div
                    className={cx(
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      mobileAppsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-1 py-1.5 pl-3">
                        {appItems.map((a) => {
                          const Icon = a.icon;
                          return (
                            <Link
                              key={a.href}
                              href={a.href}
                              onClick={() => setOpen(false)}
                              tabIndex={mobileAppsOpen ? 0 : -1}
                              className="flex items-center gap-3 rounded-2xl px-3 py-2.5 no-underline transition hover:bg-bg-alt"
                            >
                              <span
                                aria-hidden="true"
                                style={{ backgroundColor: a.accent }}
                                className="grid size-10 shrink-0 place-items-center rounded-xl text-white"
                              >
                                <Icon size={19} />
                              </span>
                              <span>
                                <span className="block text-base font-extrabold text-ink">{a.label}</span>
                                <span className="block text-xs font-semibold text-ink-soft">{a.text}</span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={rowClass}>
                <span>{l.label}</span>
                {num}
              </Link>
            );
          })}
        </div>
        {/* On narrow phones theme toggle lives here. */}
        <button
          type="button"
          aria-pressed={isDark}
          onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-line bg-bg-alt text-sm font-bold text-ink min-[420px]:hidden"
        >
          {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          {isDark ? "Switch to Light theme" : "Switch to Dark theme"}
        </button>
        <Link href="/#contact" onClick={() => setOpen(false)} className={buttonClass("sunny", "mt-3 w-full")}>
          Get in touch
          <ArrowChip className="bg-[#1b3b3f]/10 text-[#1b3b3f]" />
        </Link>
      </div>
    </header>
  );
}
