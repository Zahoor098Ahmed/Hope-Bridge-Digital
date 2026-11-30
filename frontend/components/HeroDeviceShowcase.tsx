"use client";

import { useState } from "react";
import {
  Sparkles,
  Volume2,
  Gamepad2,
  Network,
  Video,
} from "lucide-react";
import {
  BloomLearnPhone,
  AngelTalkPhone,
  BloomFocusPhone,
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
    slug: "bloom-focus",
    name: "Bloom Focus",
    category: "Attention Training",
    highlight: "15 Adaptive Focus Games & Tranquil Breathing Exercises",
    icon: Gamepad2,
    accent: "#f0784a",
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

  const activeApp = heroApps[active];
  const ActiveIcon = activeApp.icon;

  return (
    <div className="relative mx-auto w-full max-w-[640px] xl:max-w-[700px]">
      {/* 3D Carousel Stage */}
      <div className="relative isolate flex min-h-[472px] sm:min-h-[580px] items-center justify-center px-2 py-6">

        {/* Carousel Phones Track */}
        <div className="relative flex h-[422px] w-full sm:h-[514px] items-center justify-center">
          {heroApps.map((item, idx) => {
            const count = heroApps.length;
            // Calculate relative offset (-1: left, 0: center, 1: right, others: background)
            let diff = (idx - active) % count;
            if (diff > count / 2) diff -= count;
            if (diff < -count / 2) diff += count;

            const isCenter = diff === 0;
            const isLeft = diff === -1 || (diff === count - 1 && count > 2);
            const isRight = diff === 1 || (diff === -(count - 1) && count > 2);

            let styleClass = "opacity-0 pointer-events-none scale-[0.6] z-0";

            if (isCenter) {
              styleClass = "z-30 origin-top scale-[0.82] opacity-100 sm:scale-100";
            } else if (isLeft) {
              styleClass = "-translate-x-[79px] min-[380px]:-translate-x-[103px] sm:-translate-x-[135px] 2xl:-translate-x-[165px] origin-top translate-y-9 scale-[0.66] sm:origin-center sm:translate-y-0 sm:scale-[0.83] -rotate-[7deg] z-10 opacity-70 hover:opacity-100 sm:opacity-75 sm:hover:scale-[0.85] cursor-pointer";
            } else if (isRight) {
              styleClass = "translate-x-[79px] min-[380px]:translate-x-[103px] sm:translate-x-[135px] 2xl:translate-x-[165px] origin-top translate-y-9 scale-[0.66] sm:origin-center sm:translate-y-0 sm:scale-[0.83] rotate-[7deg] z-10 opacity-70 hover:opacity-100 sm:opacity-75 sm:hover:scale-[0.85] cursor-pointer";
            }

            return (
              <div
                key={item.slug}
                onClick={() => !isCenter && setActive(idx)}
                className={cx(
                  "absolute top-0 transition-all duration-500 ease-out select-none",
                  styleClass
                )}
                inert={!isCenter && !isLeft && !isRight}
                role={isCenter ? "region" : "button"}
                tabIndex={isLeft || isRight ? 0 : undefined}
                onKeyDown={(event) => {
                  if (event.target === event.currentTarget && !isCenter && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    setActive(idx);
                  }
                }}
                aria-label={isCenter ? `Active interactive demo: ${item.name}` : `Switch to ${item.name}`}
                title={!isCenter ? `Click to view ${item.name}` : undefined}
              >
                {/* Visual click affordance on side cards */}
                {!isCenter && (
                  <div className="absolute inset-0 z-40 rounded-[44px] bg-black/5 hover:bg-transparent transition" />
                )}

                <div inert={!isCenter}>
                  {item.slug === "bloomlearn" && <BloomLearnPhone />}
                  {item.slug === "angel-talk" && <AngelTalkPhone showLanguageSwitch />}
                  {item.slug === "bloom-focus" && <BloomFocusPhone showStart={false} />}
                  {item.slug === "nexia-bridge" && <NexiaBridgePhone />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Switcher Controls & Info Bar (Cleanly placed below stage so zero screen overlap occurs) */}
      <div className="mt-4 flex flex-col items-center gap-3">
        {/* App Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Select hero app"
          className="flex w-full flex-wrap items-center justify-center gap-1 border-b border-line pb-2 sm:gap-2"
        >
          {heroApps.map((item, idx) => {
            const isSelected = active === idx;
            return (
              <button
                key={item.slug}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(idx)}
                className={cx(
                  "inline-flex min-h-10 items-center rounded-xl px-2.5 text-sm font-semibold transition cursor-pointer sm:px-3.5",
                  isSelected
                    ? "bg-ink text-bg"
                    : "text-ink-soft hover:bg-accent-soft hover:text-ink"
                )}
              >
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic App Feature Highlight Pill */}
        <div className="flex items-start gap-2 px-2 text-sm font-medium text-ink-soft">
          <ActiveIcon size={14} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
          <span aria-live="polite"><strong className="text-ink">{activeApp.name}</strong> ? {activeApp.highlight}</span>
        </div>
      </div>
    </div>
  );
}
