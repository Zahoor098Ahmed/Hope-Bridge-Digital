"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  HeartHandshake,
  Languages,
  LockKeyhole,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import { cx } from "./ui";

export interface PromiseCardItem {
  title: string;
  description: string;
}

interface BubbleItem {
  id: string;
  label: string;
  detail: string;
  cardIndex: number;
  icon: typeof ShieldCheck;
  toneBg: string;
  toneText: string;
  sizeClass: string;
  rotateClass: string;
  delayMs: number;
}

const bubbles: BubbleItem[] = [
  {
    id: "no-claims",
    label: "No Claims",
    detail: "We never claim to cure or treat. Our apps support daily communication, learning, and therapy.",
    cardIndex: 0,
    icon: ShieldCheck,
    toneBg: "bg-[var(--color-tone-peach)] border-[#ff6240]/30",
    toneText: "text-[var(--color-tone-peach-ink)]",
    sizeClass: "size-20 sm:size-22",
    rotateClass: "-rotate-6",
    delayMs: 60,
  },
  {
    id: "parent-pin",
    label: "Parent PIN",
    detail: "Grown-up settings and board editing sit safely behind a parent PIN or passcode.",
    cardIndex: 1,
    icon: LockKeyhole,
    toneBg: "bg-[var(--color-tone-mint)] border-[#2bb885]/30",
    toneText: "text-[var(--color-tone-mint-ink)]",
    sizeClass: "size-22 sm:size-24",
    rotateClass: "rotate-3",
    delayMs: 130,
  },
  {
    id: "in-control",
    label: "In Control",
    detail: "Every word, picture, and lesson plan can be customized by the adults who know the child best.",
    cardIndex: 2,
    icon: SlidersHorizontal,
    toneBg: "bg-[var(--color-tone-sky)] border-[#38b6ff]/30",
    toneText: "text-[var(--color-tone-sky-ink)]",
    sizeClass: "size-20 sm:size-22",
    rotateClass: "-rotate-3",
    delayMs: 200,
  },
  {
    id: "improving",
    label: "Evolving",
    detail: "Family and therapist feedback directly shapes every update we build next.",
    cardIndex: 3,
    icon: Sparkles,
    toneBg: "bg-[var(--color-tone-lavender)] border-[#7c5dfa]/30",
    toneText: "text-[var(--color-tone-lavender-ink)]",
    sizeClass: "size-19 sm:size-21",
    rotateClass: "rotate-6",
    delayMs: 270,
  },
  {
    id: "zero-ads",
    label: "Zero Ads",
    detail: "100% ad-free and distraction-free screens designed for calm sensory focus.",
    cardIndex: 0,
    icon: CheckCircle2,
    toneBg: "bg-[var(--color-tone-butter)] border-[#e0be00]/35",
    toneText: "text-[var(--color-tone-butter-ink)]",
    sizeClass: "size-18 sm:size-20",
    rotateClass: "rotate-2",
    delayMs: 330,
  },
  {
    id: "offline",
    label: "Offline",
    detail: "Core communication boards work offline so a child's voice is always ready.",
    cardIndex: 2,
    icon: WifiOff,
    toneBg: "bg-[var(--color-tone-pink)] border-[#ff6b9d]/30",
    toneText: "text-[var(--color-tone-pink-ink)]",
    sizeClass: "size-19 sm:size-21",
    rotateClass: "-rotate-6",
    delayMs: 390,
  },
  {
    id: "bilingual",
    label: "Bilingual",
    detail: "English and Arabic are both first-class, with full RTL and dual-language tiles.",
    cardIndex: 2,
    icon: Languages,
    toneBg: "bg-[var(--color-tone-sky)] border-[#38b6ff]/30",
    toneText: "text-[var(--color-tone-sky-ink)]",
    sizeClass: "size-20 sm:size-22",
    rotateClass: "rotate-3",
    delayMs: 450,
  },
  {
    id: "family-first",
    label: "Child-First",
    detail: "Built hand-in-hand with parents, teachers, and speech/OT therapists.",
    cardIndex: 3,
    icon: HeartHandshake,
    toneBg: "bg-[var(--color-tone-mint)] border-[#2bb885]/30",
    toneText: "text-[var(--color-tone-mint-ink)]",
    sizeClass: "size-20 sm:size-22",
    rotateClass: "-rotate-3",
    delayMs: 510,
  },
];

const cardAccents = [
  {
    badge: "bg-[var(--color-tone-peach)] text-[var(--color-tone-peach-ink)]",
    ring: "border-[#ff6240]/50 shadow-[0_14px_34px_-10px_rgb(255_98_64/0.25)]",
    dot: "bg-[#ff6240]",
    icon: ShieldCheck,
  },
  {
    badge: "bg-[var(--color-tone-mint)] text-[var(--color-tone-mint-ink)]",
    ring: "border-[#2bb885]/50 shadow-[0_14px_34px_-10px_rgb(43_184_133/0.25)]",
    dot: "bg-[#2bb885]",
    icon: LockKeyhole,
  },
  {
    badge: "bg-[var(--color-tone-sky)] text-[var(--color-tone-sky-ink)]",
    ring: "border-[#38b6ff]/50 shadow-[0_14px_34px_-10px_rgb(56_182_255/0.25)]",
    dot: "bg-[#38b6ff]",
    icon: SlidersHorizontal,
  },
  {
    badge: "bg-[var(--color-tone-lavender)] text-[var(--color-tone-lavender-ink)]",
    ring: "border-[#7c5dfa]/50 shadow-[0_14px_34px_-10px_rgb(124_93_250/0.25)]",
    dot: "bg-[#7c5dfa]",
    icon: Sparkles,
  },
];

export function PromiseShowcase({ items }: { items: PromiseCardItem[] }) {
  const [visible, setVisible] = useState(false);
  const [selectedBubble, setSelectedBubble] = useState<BubbleItem | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const activeCardIndex = selectedBubble?.cardIndex ?? hoveredCard;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
      {/* Left: Interactive Clustered Bubbles Box */}
      <div
        ref={boxRef}
        className="relative overflow-hidden rounded-[32px] border-2 border-line bg-surface p-6 shadow-lift sm:p-8"
      >
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-muted">Interactive Trust Pillars</p>
            <h3 className="mt-1 font-display text-2xl text-ink sm:text-3xl">Tap any bubble</h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-alt px-3 py-1 text-xs font-bold text-ink-soft">
            <span className="size-2 rounded-full bg-emerald motion-safe:animate-pulse calm:animate-none" />
            8 promises
          </span>
        </div>

        {/* Popup Bubble Detail Card */}
        {selectedBubble && (
          <div
            key={selectedBubble.id}
            role="status"
            aria-live="polite"
            className="relative z-30 mb-5 rounded-2xl border-2 border-line bg-bg-alt/90 p-4 shadow-soft backdrop-blur-md motion-safe:animate-pop calm:animate-none"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span
                  className={cx(
                    "grid size-10 shrink-0 place-items-center rounded-full border",
                    selectedBubble.toneBg,
                    selectedBubble.toneText
                  )}
                >
                  <selectedBubble.icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink">{selectedBubble.label}</p>
                  <p className="mt-0.5 text-sm leading-snug text-ink-soft">{selectedBubble.detail}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBubble(null)}
                aria-label="Close bubble details"
                className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full bg-surface text-muted transition hover:text-ink"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Rising mini-bubbles for boiling simmer effect */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-2 top-20 overflow-hidden">
          {[
            { left: "12%", size: "size-2.5", color: "bg-[#ff6240]/30", delay: "0s", dur: "2.8s" },
            { left: "28%", size: "size-3", color: "bg-[#2bb885]/30", delay: "0.9s", dur: "3.3s" },
            { left: "46%", size: "size-2", color: "bg-[#38b6ff]/35", delay: "0.4s", dur: "2.5s" },
            { left: "63%", size: "size-3.5", color: "bg-[#ffe11d]/45", delay: "1.3s", dur: "3.1s" },
            { left: "78%", size: "size-2.5", color: "bg-[#7c5dfa]/30", delay: "0.7s", dur: "2.9s" },
            { left: "90%", size: "size-2", color: "bg-[#ff6b9d]/35", delay: "1.7s", dur: "2.6s" },
          ].map((mb, i) => (
            <span
              key={i}
              style={{ left: mb.left, animationDelay: mb.delay, animationDuration: mb.dur }}
              className={cx(
                "absolute bottom-0 rounded-full motion-safe:animate-rise calm:hidden",
                mb.size,
                mb.color
              )}
            />
          ))}
        </div>

        {/* Clustered Circular Bubbles with boiling pop animation */}
        <div className="relative flex flex-wrap items-end justify-center gap-2.5 pt-2 pb-1 sm:gap-3">
          {bubbles.map((b, idx) => {
            const Icon = b.icon;
            const isSelected = selectedBubble?.id === b.id;
            const isLinked = activeCardIndex === b.cardIndex;

            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBubble((prev) => (prev?.id === b.id ? null : b))}
                style={{
                  transitionDelay: visible ? `${b.delayMs}ms` : "0ms",
                  animationDelay: `${(idx * 0.42).toFixed(2)}s`,
                  animationDuration: `${3.0 + (idx % 3) * 0.45}s`,
                }}
                className={cx(
                  "group relative flex cursor-pointer flex-col items-center justify-center rounded-full border-2 p-2 text-center shadow-soft transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:scale-110 hover:shadow-lift active:scale-95 calm:transition-none",
                  b.sizeClass,
                  b.toneBg,
                  b.toneText,
                  !isSelected && b.rotateClass,
                  visible ? "scale-100 opacity-100" : "translate-y-6 scale-50 opacity-0",
                  isSelected && "z-20 -translate-y-1.5 scale-110 ring-4 ring-brand/25",
                  !isSelected && isLinked && "ring-2 ring-ink/20 -translate-y-1",
                  visible && !isSelected && "motion-safe:animate-boil-pop",
                  "calm:animate-none"
                )}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full border-2 border-current opacity-40 motion-safe:animate-ping calm:hidden"
                  />
                )}
                <Icon size={20} strokeWidth={2.2} className="mb-1 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span className="text-[11px] leading-tight font-extrabold tracking-tight sm:text-xs">{b.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: 4 Polished Work Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item, i) => {
          const style = cardAccents[i % cardAccents.length];
          const CardIcon = style.icon;
          const isHighlighted = activeCardIndex === i;

          return (
            <div
              key={item.title}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => {
                const match = bubbles.find((b) => b.cardIndex === i);
                if (match) setSelectedBubble(match);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  const match = bubbles.find((b) => b.cardIndex === i);
                  if (match) setSelectedBubble(match);
                }
              }}
              className={cx(
                "group relative cursor-pointer overflow-hidden rounded-[28px] border-2 border-line bg-surface p-6 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift sm:p-7",
                isHighlighted && style.ring
              )}
            >
              {/* Decorative mini bubbles in card corner that pop on hover */}
              <span
                aria-hidden="true"
                className={cx(
                  "pointer-events-none absolute -top-2 -right-2 size-10 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-150",
                  style.dot
                )}
              />
              <span
                aria-hidden="true"
                className={cx(
                  "pointer-events-none absolute top-6 right-5 size-3 rounded-full opacity-35 transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-125",
                  style.dot
                )}
              />

              <div className="mb-4 flex items-center justify-between gap-2">
                <span className={cx("inline-flex h-9 items-center gap-1.5 rounded-xl px-3 font-display text-sm", style.badge)}>
                  <CardIcon size={15} aria-hidden="true" />
                  0{i + 1}
                </span>
                <span className="text-[11px] font-bold text-muted opacity-0 transition group-hover:opacity-100">
                  View bubble →
                </span>
              </div>

              <h3 className="mb-2 text-lg text-ink">{item.title}</h3>
              <p className="text-ink-soft">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
