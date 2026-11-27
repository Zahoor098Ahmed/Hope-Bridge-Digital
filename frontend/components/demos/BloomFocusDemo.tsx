"use client";

import { useEffect, useState } from "react";
import { Bone, Rocket, Fish, WandSparkles, Smile, SmilePlus, PartyPopper, Moon, Frown, Angry, Star, Brain, TrafficCone, Circle, type LucideIcon } from "lucide-react";
import { buttonClass, demoBoxClass, demoLabelClass } from "@/components/ui";

const heroes: [LucideIcon, string][] = [
  [Bone, "Rexy Roarson"],
  [Rocket, "Captain Blastoff"],
  [Fish, "Splash Dash"],
  [WandSparkles, "Sparkle Hoof"],
];

const feelings: [LucideIcon, string, boolean][] = [
  [Smile, "Happy", true],
  [SmilePlus, "Calm", true],
  [PartyPopper, "Excited", true],
  [Moon, "Tired", false],
  [Frown, "Worried", false],
  [Angry, "Grumpy", false],
];

const today: [LucideIcon, string, string][] = [
  [Star, "Tap the Stars", "Sustained attention"],
  [Brain, "Memory Sequence", "Working memory"],
  [TrafficCone, "Go / No-Go", "Impulse control"],
  [Circle, "Find the Blue", "Visual attention"],
];

const phases = [
  { label: "Breathe in…", scale: 1.25, ms: 4000 },
  { label: "Hold…", scale: 1.25, ms: 2000 },
  { label: "Breathe out…", scale: 0.85, ms: 4000 },
];

const pickClass =
  "cursor-pointer border-2 border-line bg-bg font-bold text-ink aria-pressed:border-accent aria-pressed:bg-accent-soft";

function Breathing() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setP((x) => (x + 1) % phases.length), phases[p].ms);
    return () => clearTimeout(t);
  }, [p]);
  return (
    <div
      aria-live="polite"
      className="mx-auto my-2.5 grid size-[150px] place-items-center rounded-full bg-[radial-gradient(circle,#fff_0%,color-mix(in_srgb,var(--accent)_45%,#fff)_100%)] text-center font-extrabold text-[#232546] transition-transform duration-[4000ms] ease-in-out"
      style={{ transform: `scale(${phases[p].scale})` }}
    >
      {phases[p].label}
    </div>
  );
}

function HeroSays({ icon: Artwork, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-ink" aria-hidden="true"><Artwork size={26} strokeWidth={1.75} /></span>
      <span className="rounded-[18px] rounded-tl-[4px] bg-surface px-4 py-3 font-bold">{children}</span>
    </div>
  );
}

function TodayGames() {
  return (
    <div className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2">
      {today.map(([Artwork, g, s]) => (
        <article key={g} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-2xl border border-accent/15 bg-surface p-3">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg bg-accent-soft text-ink">
            <Artwork size={18} strokeWidth={1.75} />
          </span>
          <div>
            <h3 className="text-sm leading-snug">{g}</h3>
            <p className="mt-1 text-sm leading-snug text-ink-soft">{s}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function BloomFocusDemo() {
  const [hero, setHero] = useState(0);
  const [feeling, setFeeling] = useState<number | null>(null);
  const [calmFirst, setCalmFirst] = useState(true);

  const [heroIcon, heroName] = heroes[hero];
  const f = feeling === null ? null : feelings[feeling];

  return (
    <div className={demoBoxClass}>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <div>
          <div className={demoLabelClass}>1 · Choose a hero</div>
          <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Heroes">
            {heroes.map(([Artwork, n], idx) => (
              <button
                key={n}
                type="button"
                aria-pressed={idx === hero}
                onClick={() => setHero(idx)}
                className={`${pickClass} flex items-center gap-1.5 rounded-2xl px-3 py-2 text-[0.9rem]`}
              >
                <Artwork size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0" /> {n}
              </button>
            ))}
          </div>
          <div className={demoLabelClass}>2 · How are you feeling today?</div>
          <div className="grid grid-cols-2 gap-2.5 min-[400px]:grid-cols-3" role="group" aria-label="Feelings">
            {feelings.map(([Artwork, l], idx) => (
              <button
                key={l}
                type="button"
                aria-pressed={idx === feeling}
                onClick={() => {
                  setFeeling(idx);
                  setCalmFirst(true);
                }}
                className={`${pickClass} flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-[18px] px-1 py-3 text-[0.85rem] font-extrabold sm:px-1.5 sm:py-3.5 sm:text-[0.95rem]`}
              >
                <Artwork size={34} strokeWidth={1.75} aria-hidden="true" />
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-[260px] flex-col gap-3.5 rounded-[22px] bg-accent-soft p-4 sm:p-6" aria-live="polite">
          {!f && <HeroSays icon={heroIcon}>Hi friend, I&apos;m {heroName}! Tap a face to tell me how you feel.</HeroSays>}
          {f && f[2] && (
            <>
              <HeroSays icon={heroIcon}>Yay, you feel {f[1].toLowerCase()}! Here is today&apos;s training. Let&apos;s go!</HeroSays>
              <TodayGames />
            </>
          )}
          {f && !f[2] && calmFirst && (
            <>
              <HeroSays icon={heroIcon}>
                It&apos;s okay to feel {f[1].toLowerCase()}. Let&apos;s visit the Calm Corner and breathe together first.
              </HeroSays>
              <Breathing />
              <button type="button" className={buttonClass("ghost")} onClick={() => setCalmFirst(false)}>
                I feel better now →
              </button>
            </>
          )}
          {f && !f[2] && !calmFirst && (
            <>
              <HeroSays icon={heroIcon}>Great breathing! Calm mode is on, so today&apos;s games will be gentle.</HeroSays>
              <TodayGames />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
