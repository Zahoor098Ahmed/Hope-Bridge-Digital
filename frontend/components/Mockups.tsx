"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Angry,
  Apple,
  BookOpen,
  CalendarDays,
  Footprints,
  Gamepad2,
  HeartPulse,
  House,
  MapPin,
  PawPrint,
  PersonStanding,
  Shapes,
  Wrench,
  Bone,
  Check,
  Frown,
  Moon,
  PartyPopper,
  Smile,
  SmilePlus,
  Play,
  RotateCcw,
  Sparkles,
  Video,
  Volume2,
  Zap,
} from "lucide-react";
import { cx } from "./ui";
import { speak } from "@/lib/speak";
import { lessons as bloomLessons } from "@/lib/bloomlearn-lessons";
import { SceneView } from "./bloomlearn/SceneView";
import { Emoji } from "./Emoji";

function Phone({ children, className, label }: { children: ReactNode; className?: string; label: string }) {
  return (
    <div
      className={cx(
        !className?.includes("absolute") && "relative",
        "w-[258px] shrink-0 rounded-[44px] bg-[linear-gradient(150deg,#34385a_0%,#14162a_45%,#262846_100%)] p-[9px] shadow-phone ring-1 ring-white/10 transition-transform duration-300 hover:[animation-play-state:paused]",
        className
      )}
      role="region"
      aria-label={label}
    >
      {/* side buttons */}
      <span aria-hidden="true" className="absolute top-28 -left-[3px] h-10 w-[3px] rounded-l bg-[#262846]" />
      <span aria-hidden="true" className="absolute top-40 -left-[3px] h-14 w-[3px] rounded-l bg-[#262846]" />
      <span aria-hidden="true" className="absolute top-32 -right-[3px] h-16 w-[3px] rounded-r bg-[#262846]" />
      <div className="relative flex h-[496px] flex-col overflow-hidden rounded-[36px] bg-white font-sans text-xs leading-snug text-[#232546]">
        <div className="relative z-10 mx-auto mt-2 mb-1.5 h-[20px] w-[76px] shrink-0 rounded-full bg-[#0c0d1c]" />
        {children}
        {/* glass reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.22)_0%,transparent_28%)]"
        />
      </div>
    </div>
  );
}

function ScreenHead({ title, right }: { title: string; right: ReactNode }) {
  return (
    <div className="flex items-center justify-between px-3.5 pt-0.5 pb-1.5 font-head text-xs font-bold text-muted border-b border-black/5">
      <span className="flex items-center gap-1.5 text-ink font-semibold">
        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
        {title}
      </span>
      <span>{right}</span>
    </div>
  );
}

function ScreenBody({ children }: { children: ReactNode }) {
  return <div className="flex flex-1 flex-col gap-2 p-3 overflow-hidden">{children}</div>;
}

/* ─────────────────────────────────────────────────────────────────────────────
   1. Angel Talk Phone (Clinical AAC Talk Board — Clean Vector Icons)
   ─────────────────────────────────────────────────────────────────────────── */

type TileDef = {
  emoji: string;
  labelEn: string;
  labelAr: string;
  bg: string;
  color: string;
};

const aacTiles: TileDef[] = [
  { emoji: "🧒", labelEn: "I", labelAr: "أنا", bg: "#fce7f3", color: "#be185d" },
  { emoji: "🤲", labelEn: "Want", labelAr: "أريد", bg: "#e0f2fe", color: "#0369a1" },
  { emoji: "💧", labelEn: "Water", labelAr: "ماء", bg: "#ccfbf1", color: "#0f766e" },
  { emoji: "😊", labelEn: "Happy", labelAr: "سعيد", bg: "#fef3c7", color: "#b45309" },
  { emoji: "😴", labelEn: "Tired", labelAr: "متعب", bg: "#ede9fe", color: "#6d28d9" },
  { emoji: "⚽", labelEn: "Play", labelAr: "ألعب", bg: "#ffedd5", color: "#c2410c" },
  { emoji: "🍎", labelEn: "Food", labelAr: "طعام", bg: "#ffe4e6", color: "#e11d48" },
  { emoji: "👨‍👩‍👧", labelEn: "Family", labelAr: "عائلة", bg: "#fae8ff", color: "#a21caf" },
  { emoji: "🌳", labelEn: "Outside", labelAr: "بالخارج", bg: "#dcfce7", color: "#15803d" },
];

export function AngelTalkPhone({ className }: { className?: string }) {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [words, setWords] = useState<string[]>(["I", "Want", "Water"]);

  const handleTileClick = (tile: TileDef) => {
    const text = lang === "en" ? tile.labelEn : tile.labelAr;
    setWords((prev) => [...prev, text]);
    speak(text, undefined, lang === "ar" ? "ar-SA" : "en-US");
  };

  const speakFullSentence = () => {
    if (words.length === 0) return;
    speak(words.join(" "), undefined, lang === "ar" ? "ar-SA" : "en-US");
  };

  const handleQuick = (phrase: string, spokenText: string) => {
    setWords((prev) => [...prev, phrase]);
    speak(spokenText, undefined, lang === "ar" ? "ar-SA" : "en-US");
  };

  const handleClear = () => {
    if (words.length > 1) {
      setWords((prev) => prev.slice(0, -1));
    } else {
      setWords([]);
    }
  };

  return (
    <Phone className={className} label="Angel Talk assistive communication AAC tablet app">
      <ScreenHead
        title="Angel Talk"
        right={
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-1 rounded-lg bg-black/5 px-2 py-0.5 text-[9.5px] font-bold text-muted hover:bg-black/10 active:scale-95 cursor-pointer"
            title="Clear last tile"
          >
            <RotateCcw size={10} />
            <span>Clear</span>
          </button>
        }
      />
      <ScreenBody>
        {/* Sentence strip — fixed with no-scrollbar and pinned speaker button */}
        <div className="flex min-h-[42px] items-center gap-1.5 rounded-[14px] bg-[#efeaff] p-1.5 font-bold text-[#372b73] shadow-inner">
          <div className="flex flex-1 items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
            {words.length === 0 ? (
              <span className="text-[10px] text-muted font-normal italic px-1.5">Tap tiles to formulate sentence...</span>
            ) : (
              words.map((w, idx) => (
                <span
                  key={`${w}-${idx}`}
                  className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#232546] shadow-2xs border border-[#e1daf5]"
                >
                  {w}
                </span>
              ))
            )}
          </div>
          <button
            type="button"
            onClick={speakFullSentence}
            disabled={words.length === 0}
            className="grid size-[28px] shrink-0 place-items-center rounded-xl bg-[#7a5af5] text-white shadow-2xs transition hover:bg-[#6846eb] active:scale-95 disabled:opacity-40 cursor-pointer"
            title="Speak sentence"
          >
            <Volume2 size={13} />
          </button>
        </div>

        {/* Quick access bar with clean Lucide icons */}
        <div className="grid grid-cols-4 gap-1">
          {[
            { emoji: "🆘", label: "Help", spoken: "Help please", color: "text-amber-700 bg-amber-50" },
            { emoji: "💧", label: "Water", spoken: "Water please", color: "text-blue-700 bg-blue-50" },
            { emoji: "🚻", label: "Toilet", spoken: "Toilet please", color: "text-teal-700 bg-teal-50" },
            { emoji: "✋", label: "Stop", spoken: "Stop please", color: "text-rose-700 bg-rose-50" },
          ].map(({ emoji, label, spoken, color }) => (
            <button
              key={label}
              type="button"
              onClick={() => handleQuick(label, spoken)}
              className={cx(
                "flex items-center justify-center gap-1 rounded-[10px] py-1 px-0.5 text-center text-[10px] font-bold transition hover:opacity-90 active:scale-95 cursor-pointer border border-black/5",
                color
              )}
            >
              <Emoji e={emoji} size={12} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Professional AAC Pictogram Grid */}
        <div className="grid grid-cols-3 gap-1.5 flex-1">
          {aacTiles.map((t) => {
            const label = lang === "en" ? t.labelEn : t.labelAr;
            return (
              <button
                key={t.labelEn}
                type="button"
                onClick={() => handleTileClick(t)}
                className="flex flex-col items-center justify-center rounded-[14px] border border-black/5 p-1.5 text-center font-bold transition hover:shadow-sm hover:scale-[1.02] active:scale-95 cursor-pointer"
                style={{ background: t.bg }}
              >
                <Emoji e={t.emoji} size={30} className="mb-0.5 drop-shadow-[0_2px_2px_rgb(0_0_0/0.15)]" />
                <span className="text-[11px] font-bold text-[#232546] truncate w-full">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Language switch */}
        <div className="flex items-center justify-between border-t border-black/5 pt-1.5">
          <span className="text-[9.5px] font-bold text-muted">Bilingual AAC:</span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => {
                setLang("en");
                setWords(["I", "Want", "Water"]);
              }}
              className={cx(
                "rounded-full px-2 py-0.5 text-[9.5px] font-bold transition cursor-pointer",
                lang === "en" ? "bg-[#7a5af5] text-white" : "bg-black/5 text-muted hover:bg-black/10"
              )}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => {
                setLang("ar");
                setWords(["أنا", "أريد", "ماء"]);
              }}
              className={cx(
                "rounded-full px-2 py-0.5 text-[9.5px] font-bold transition cursor-pointer",
                lang === "ar" ? "bg-[#7a5af5] text-white" : "bg-black/5 text-muted hover:bg-black/10"
              )}
            >
              العربية
            </button>
          </div>
        </div>
      </ScreenBody>
    </Phone>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   2. BloomLearn Phone (video lesson playing, with its stages underneath)
   ─────────────────────────────────────────────────────────────────────────── */

export function BloomLearnPhone({ className, alternate = false }: { className?: string; alternate?: boolean }) {
  const lesson = bloomLessons[alternate ? 1 : 0];
  const [i, setI] = useState(0);
  const scene = lesson.scenes[i];

  // Step through the lesson's stages like a playing video (paused in Calm mode).
  useEffect(() => {
    const id = setInterval(() => {
      if (document.documentElement.dataset.calm === "true") return;
      setI((n) => (n + 1) % lesson.scenes.length);
    }, 4000);
    return () => clearInterval(id);
  }, [lesson.scenes.length]);

  return (
    <Phone className={className} label="BloomLearn playing a Grade 3 Science video lesson, stage by stage">
      <ScreenHead
        title="BloomLearn"
        right={
          <span className="flex items-center gap-1 rounded-full bg-[#12a37b]/10 px-2 py-0.5 text-[9.5px] font-bold text-[#0d6e50]">
            <Video size={10} /> Lessons
          </span>
        }
      />
      <ScreenBody>
        <div className="grid grid-cols-3 gap-1 text-center text-[9.5px] font-bold">
          {["🔬 Science", "➗ Math", "🔤 English"].map((s, k) => (
            <span key={s} className={cx("rounded-lg py-1", k === 0 ? "bg-[#e3f7ef] text-[#0d6e50]" : "bg-black/[0.04] text-[#6e7191]")}>
              {s}
            </span>
          ))}
        </div>
        <div>
          <div className="text-[9px] font-semibold text-[#6e7191]">Grade 3 · Ch 1 · Plants</div>
          <div className="text-[12px] font-extrabold">{lesson.title.en}</div>
        </div>
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black [container-type:inline-size]">
          <SceneView key={i} scene={scene} camera={{ animation: "cam-in 4s linear both" }} className="animate-scene-in" />
          <div className="absolute inset-x-[5%] bottom-[6%] text-center">
            <span className="rounded-md bg-black/60 px-1.5 py-0.5 text-[8.5px] leading-tight font-semibold text-white">{scene.lines[0].en}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/25">
            <div className="h-full bg-[#34d399] transition-all duration-700" style={{ width: `${((i + 1) / lesson.scenes.length) * 100}%` }} />
          </div>
        </div>
        <div className="grid gap-1">
          {lesson.scenes.map((s, k) => (
            <div
              key={k}
              className={cx(
                "flex items-center gap-2 rounded-lg px-2 py-1 text-[10px] font-bold",
                k === i ? "bg-[#e3f7ef] text-[#0d6e50]" : k < i ? "text-[#232546]" : "text-[#9a9db8]"
              )}
            >
              <span
                className={cx(
                  "grid size-4 place-items-center rounded-full text-[8px] text-white",
                  k <= i ? "bg-[#12a37b]" : "bg-[#d9d6e5]"
                )}
              >
                {k < i ? "✓" : k + 1}
              </span>
              {s.title.en}
              <span className="ml-auto font-normal text-[#9a9db8]">{s.title.ar}</span>
            </div>
          ))}
        </div>
      </ScreenBody>
    </Phone>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   3. Bloom Focus Phone (Pediatric Attention Training with Adaptive Feedback)
   ─────────────────────────────────────────────────────────────────────────── */

export function BloomFocusPhone({ className, alternate = false, showStart = true }: { className?: string; alternate?: boolean; showStart?: boolean }) {
  const [activeFeeling, setActiveFeeling] = useState<string>("focused");
  const [score, setScore] = useState(15);
  const [gameActive, setGameActive] = useState(alternate);
  const [tappedTargets, setTappedTargets] = useState<number[]>([]);

  const feelings = [
    { id: "focused", label: "Happy", icon: Smile, quote: "Yay, you feel happy! Let's play today's 4 games." },
    { id: "calm", label: "Calm", icon: SmilePlus, quote: "Nice and calm. You're ready to focus!" },
    { id: "energetic", label: "Excited", icon: PartyPopper, quote: "So excited! Let's use that energy in Flash Match." },
    { id: "tired", label: "Tired", icon: Moon, quote: "It's okay to feel tired. Let's breathe together first." },
    { id: "worried", label: "Worried", icon: Frown, quote: "I'm here with you. Let's visit the Calm Corner first." },
    { id: "grumpy", label: "Grumpy", icon: Angry, quote: "Grumpy days happen. A little breathing will help." },
  ];

  const currentFeeling = feelings.find((f) => f.id === activeFeeling) || feelings[0];

  const handleTargetClick = (idx: number) => {
    if (tappedTargets.includes(idx)) return;
    setTappedTargets((prev) => [...prev, idx]);
    setScore((s) => s + 1);
    speak("Target hit!");
  };

  return (
    <Phone className={className} label="Bloom Focus feelings check-in with the hero Rexy">
      <ScreenHead
        title="Bloom Focus"
        right={
          <span className="flex items-center gap-1 rounded-full bg-[#ef7d4f]/15 px-2 py-0.5 text-[9.5px] font-extrabold text-[#ef7d4f]">
            <Sparkles size={10} />
            <span>Score: {score}</span>
          </span>
        }
      />
      <ScreenBody>
        {!gameActive ? (
          <>
            {/* Attention Coach Dialogue */}
            <div className="flex items-center gap-2.5 rounded-2xl bg-[#fff0e8] p-2.5 border border-[#fed7aa]/50">
              <Bone size={28} strokeWidth={1.75} className="shrink-0 text-[#c2410c]" aria-hidden="true" />
              <p className="text-[10px] font-bold text-[#431407] leading-snug">{currentFeeling.quote}</p>
            </div>

            <div className="px-0.5 text-[10.5px] font-bold text-[#232546]">How are you feeling today?</div>

            {/* Structured State Check-in Buttons */}
            <div className="grid flex-1 grid-cols-3 gap-1.5">
              {feelings.map((f) => {
                const isSel = f.id === activeFeeling;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={isSel}
                    onClick={() => {
                      setActiveFeeling(f.id);
                      speak(f.label);
                    }}
                    className={cx(
                      "flex flex-col items-center justify-center rounded-xl border p-2 text-center transition active:scale-95 cursor-pointer",
                      isSel
                        ? "bg-[#fff0e8] border-[#ef7d4f] text-[#c2410c] shadow-2xs"
                        : "bg-surface border-line text-ink-soft hover:bg-black/5"
                    )}
                  >
                    <f.icon size={26} strokeWidth={1.75} className="mb-1 shrink-0" aria-hidden="true" />
                    <span className="text-[10px] font-bold">{f.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Launch Attention Exercise */}
            {showStart && (
              <button
                type="button"
                onClick={() => {
                  setGameActive(true);
                  setTappedTargets([]);
                  speak("Sustained attention exercise started.");
                }}
                className="mt-auto flex items-center justify-center gap-1.5 rounded-full bg-[#ef7d4f] py-2 text-center text-[11px] font-bold text-white shadow-xs hover:bg-[#d96637] active:scale-95 cursor-pointer"
              >
                <Play size={12} fill="currentColor" />
                <span>Let's go!</span>
              </button>
            )}
          </>
        ) : (
          <div className="flex flex-col h-full justify-between py-1 text-center">
            <div className="rounded-xl bg-[#fff0e8] p-2 text-[10.5px] font-bold text-[#b34015]">
              Sustained Visual Focus: Tap active targets
            </div>

            <div className="grid grid-cols-3 gap-2 my-auto px-1">
              {[0, 1, 2].map((idx) => {
                const hit = tappedTargets.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleTargetClick(idx)}
                    className={cx(
                      "grid size-14 mx-auto place-items-center rounded-2xl text-xs font-bold transition transform cursor-pointer border",
                      hit
                        ? "bg-emerald-100 border-emerald-300 text-emerald-800 scale-95"
                        : "bg-amber-100 border-amber-300 text-amber-900 animate-pulse hover:scale-105"
                    )}
                  >
                    {hit ? <Check size={20} /> : <Zap size={20} />}
                  </button>
                );
              })}
            </div>

            <div className="text-[10.5px] font-bold text-muted">
              {tappedTargets.length === 3 ? "Target accuracy achieved (>85%)" : `Targets: ${tappedTargets.length} / 3`}
            </div>

            <button
              type="button"
              onClick={() => setGameActive(false)}
              className="mt-2 rounded-full bg-[#232546] py-1.5 text-center text-[10px] font-bold text-white hover:bg-black active:scale-95 cursor-pointer"
            >
              Complete Exercise
            </button>
          </div>
        )}
      </ScreenBody>
    </Phone>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   4. Nexia Bridge Phone (Multi-Role Clinical Portal)
   ─────────────────────────────────────────────────────────────────────────── */

const nexiaTabs: [string, "home" | "progress" | "targets" | "messages"][] = [
  ["Home", "home"],
  ["Progress", "progress"],
  ["Targets", "targets"],
  ["Team", "messages"],
];

export function NexiaBridgePhone({ className, alternate = false }: { className?: string; alternate?: boolean }) {
  const [tab, setTab] = useState<"home" | "progress" | "targets" | "messages">(alternate ? "progress" : "home");
  const [tasks, setTasks] = useState<boolean[]>([true, true, false]);
  const [replied, setReplied] = useState(false);

  const toggleTask = (idx: number) => {
    setTasks((prev) => {
      const copy = [...prev];
      copy[idx] = !copy[idx];
      return copy;
    });
  };

  const doneCount = tasks.filter(Boolean).length;

  return (
    <Phone className={className} label="Nexia Bridge clinical and education multidisciplinary portal app">
      <ScreenHead
        title="Nexia Bridge"
        right={
          <span className="rounded-full bg-[#4f46e5]/10 px-1.5 py-0.5 text-[9px] font-bold text-[#4f46e5]">
            Clinical Portal
          </span>
        }
      />
      <ScreenBody>
        {/* Child Record Header */}
        <div className="flex items-center gap-2 rounded-xl bg-[#f4eee6] p-2 border border-[#e8e2d9]/60 shrink-0">
          <span className="grid size-7 place-items-center rounded-full bg-[#4f46e5] text-xs font-bold text-white">A</span>
          <span className="leading-tight">
            <span className="block font-bold text-xs text-ink">Adam · Age 6</span>
            <span className="text-[9px] text-[#6e7191]">Care Team: ABA · SLP · OT</span>
          </span>
          <span className="ml-auto rounded-full bg-emerald-100 px-1.5 py-0.5 text-[8.5px] font-bold text-emerald-800">
            Active
          </span>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {tab === "home" && (
            <div className="grid gap-2">
              <div className="rounded-xl border border-line bg-surface p-2.5 shadow-2xs">
                <div className="mb-1 flex justify-between text-[10px] font-bold">
                  <span>Home Practice Completion</span>
                  <span className="text-[#4f46e5]">{doneCount} / 3 Tasks</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-black/5 mb-2">
                  <div
                    className="h-full rounded-full bg-[#4f46e5] transition-all duration-300"
                    style={{ width: `${(doneCount / 3) * 100}%` }}
                  />
                </div>
                <div className="grid gap-1.5 text-[10px]">
                  {[
                    "Request using picture tile",
                    "Independent tooth brushing (5 steps)",
                    "Identify 3 emotions during play",
                  ].map((t, idx) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleTask(idx)}
                      className="flex items-center gap-2 text-left cursor-pointer transition active:scale-98"
                    >
                      <span
                        className={cx(
                          "grid size-3.5 place-items-center rounded-full text-[8px] text-white transition",
                          tasks[idx] ? "bg-[#12a37b]" : "border border-black/20 text-transparent"
                        )}
                      >
                        ✓
                      </span>
                      <span className={tasks[idx] ? "text-ink line-through opacity-70" : "text-ink font-semibold"}>
                        {t}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* SLP Message */}
              <div className="rounded-xl bg-[#eef0ff] p-2.5 text-[9.5px] leading-relaxed border border-[#e0e4fc]">
                <span className="font-bold text-[#4f46e5] block mb-0.5">Sara SLP (Speech Therapist):</span>
                Adam mastered two-word spontaneous requests today using visual symbols.
                {replied ? (
                  <span className="mt-1 block font-bold text-[#12a37b]">Confirmed reply sent.</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setReplied(true)}
                    className="mt-1.5 block rounded-md bg-[#4f46e5] px-2 py-0.5 text-[8.5px] font-bold text-white hover:bg-[#3f38c9] cursor-pointer"
                  >
                    Confirm &amp; Acknowledge
                  </button>
                )}
              </div>
            </div>
          )}

          {tab === "progress" && (
            <div className="grid gap-2 text-[9.5px]">
              <div className="rounded-xl border border-line bg-surface p-2 shadow-2xs">
                <div className="flex justify-between font-bold mb-1">
                  <span>ABA Target Acquisition</span>
                  <span className="text-[#4f46e5]">88%</span>
                </div>
                <div className="h-1 rounded-full bg-black/5 overflow-hidden">
                  <div className="h-full bg-[#4f46e5] w-[88%]" />
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface p-2 shadow-2xs">
                <div className="flex justify-between font-bold mb-1">
                  <span>Speech &amp; Language Goals</span>
                  <span className="text-[#12a37b]">92%</span>
                </div>
                <div className="h-1 rounded-full bg-black/5 overflow-hidden">
                  <div className="h-full bg-[#12a37b] w-[92%]" />
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface p-2 shadow-2xs">
                <div className="flex justify-between font-bold mb-1">
                  <span>Occupational Therapy Regulation</span>
                  <span className="text-[#ef7d4f]">85%</span>
                </div>
                <div className="h-1 rounded-full bg-black/5 overflow-hidden">
                  <div className="h-full bg-[#ef7d4f] w-[85%]" />
                </div>
              </div>
            </div>
          )}

          {tab === "targets" && (
            <div className="grid gap-1.5 text-[9.5px]">
              <div className="rounded-xl border border-line bg-surface p-2">
                <span className="rounded bg-emerald-100 px-1 py-0.2 text-[8px] font-bold text-emerald-800">Achieved</span>
                <p className="mt-1 font-bold text-ink">Two-word spontaneous requests</p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-2">
                <span className="rounded bg-blue-100 px-1 py-0.2 text-[8px] font-bold text-blue-800">In Progress</span>
                <p className="mt-1 font-bold text-ink">Turn-taking during tabletop games</p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-2">
                <span className="rounded bg-purple-100 px-1 py-0.2 text-[8px] font-bold text-purple-800">In Progress</span>
                <p className="mt-1 font-bold text-ink">Independent task sequencing</p>
              </div>
            </div>
          )}

          {tab === "messages" && (
            <div className="grid gap-1.5 text-[9.5px]">
              <div className="rounded-xl bg-[#eef0ff] p-2 leading-relaxed">
                <span className="font-bold text-[#4f46e5] block text-[8.5px]">Speech Therapist (SLP)</span>
                We practiced naming actions with BloomLearn visual prompts today.
              </div>
              <div className="rounded-xl bg-[#f0fdf4] p-2 leading-relaxed ml-3 border border-emerald-100">
                <span className="font-bold text-[#12a37b] block text-[8.5px]">Parent Note</span>
                Adam demonstrated the same words at home during dinner!
              </div>
            </div>
          )}
        </div>

        {/* Tab Bar Navigation */}
        <div className="mt-auto grid grid-cols-4 rounded-xl border border-line p-0.5 text-center text-[9px] font-bold bg-surface">
          {nexiaTabs.map(([label, tKey]) => (
            <button
              key={label}
              type="button"
              onClick={() => setTab(tKey)}
              className={cx(
                "rounded-lg py-1 transition cursor-pointer",
                tab === tKey ? "bg-[#eef0ff] text-[#4f46e5] font-extrabold" : "text-[#6e7191] hover:text-ink"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </ScreenBody>
    </Phone>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Component Dispatcher
   ─────────────────────────────────────────────────────────────────────────── */

const angelCategories = [
  [BookOpen, "Letters and numbers", "\u0627\u0644\u062d\u0631\u0648\u0641 \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645"],
  [PawPrint, "Animals", "\u0627\u0644\u062d\u064a\u0648\u0627\u0646\u0627\u062a"],
  [Shapes, "Attributes", "\u0627\u0644\u0635\u0641\u0627\u062a"],
  [PersonStanding, "Body", "\u0627\u0644\u062c\u0633\u0645"],
  [CalendarDays, "Calendar", "\u0627\u0644\u062a\u0642\u0648\u064a\u0645"],
  [Footprints, "Actions", "\u0627\u0644\u0623\u0641\u0639\u0627\u0644"],
  [Gamepad2, "Play", "\u0627\u0644\u0623\u0644\u0639\u0627\u0628"],
  [MapPin, "Places", "\u0627\u0644\u0623\u0645\u0627\u0643\u0646"],
  [Apple, "Food and drinks", "\u0627\u0644\u0623\u0637\u0639\u0645\u0629 \u0648\u0627\u0644\u0645\u0634\u0631\u0648\u0628\u0627\u062a"],
  [HeartPulse, "Health", "\u0627\u0644\u0635\u062d\u0629"],
  [Wrench, "Tools", "\u0627\u0644\u0623\u062f\u0648\u0627\u062a"],
  [House, "Home", "\u0627\u0644\u0645\u0646\u0632\u0644"],
] as const;

const angelCategoryWords = [
  ["Letter", "حرف", "Number", "رقم"],
  ["Cat", "قطة", "Dog", "كلب"],
  ["Big", "كبير", "Small", "صغير"],
  ["Head", "رأس", "Foot", "قدم"],
  ["Today", "اليوم", "Tomorrow", "غدًا"],
  ["Walk", "امشِ", "Stand", "قف"],
  ["Game", "لعبة", "Play", "العب"],
  ["Home", "المنزل", "School", "المدرسة"],
  ["Apple", "تفاحة", "Water", "ماء"],
  ["Doctor", "طبيب", "Medicine", "دواء"],
  ["Tool", "أداة", "Fix", "أصلح"],
  ["Door", "باب", "Room", "غرفة"],
] as const;

function AngelTalkHomePhone({ language }: { language: "ar" | "en" }) {
  const arabic = language === "ar";
  const [category, setCategory] = useState<number | null>(null);
  const [spoken, setSpoken] = useState("");
  const words = category === null ? null : angelCategoryWords[category];
  const title = category === null ? (arabic ? "الفئات" : "Categories") : angelCategories[category][arabic ? 2 : 1];

  return (
    <Phone label={arabic ? "Angel Talk Arabic home screen" : "Angel Talk English home screen"}>
      <div lang={language} dir={arabic ? "rtl" : "ltr"} className="flex flex-1 flex-col bg-[#f7f4eb]">
        <div className="bg-[#185949] px-3 py-3 text-white">
          <span className="block text-[10px] font-medium">{arabic ? "\u0645\u0633\u0627\u0621 \u0627\u0644\u062e\u064a\u0631" : "Good evening"}</span>
          <strong className="text-xl">Abu Bakar</strong>
        </div>
        <div className="p-2.5">
          <div className="mb-2 flex items-center gap-2">
            {category !== null && (
              <button type="button" onClick={() => { setCategory(null); setSpoken(""); }} className="cursor-pointer rounded-lg bg-white px-2 py-1 font-semibold">
                {arabic ? "رجوع" : "Back"}
              </button>
            )}
            <p className="text-sm font-bold">{title}</p>
          </div>
          {words ? (
            <div className="grid grid-cols-2 gap-2">
              {[arabic ? words[1] : words[0], arabic ? words[3] : words[2]].map((word) => (
                <button key={word} type="button" onClick={() => { setSpoken(word); speak(word); }} className="flex min-h-20 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl bg-white p-2 font-bold text-[#185949] hover:bg-[#ddf2eb]">
                  <Volume2 size={24} aria-hidden="true" />
                  {word}
                </button>
              ))}
              <p aria-live="polite" className="col-span-2 text-center text-sm font-semibold">{spoken}</p>
            </div>
          ) : (
          <div className="grid grid-cols-3 gap-1.5">
            {angelCategories.map(([Artwork, english, translation], index) => (
              <button key={english} type="button" onClick={() => setCategory(index)} className="flex min-h-[74px] cursor-pointer flex-col items-center gap-1 rounded-xl border border-transparent bg-white p-1.5 text-center hover:border-[#185949]/40">
                <span className={cx("grid h-8 w-full place-items-center rounded-lg", [
                  "bg-[#ddf2eb] text-[#126653]",
                  "bg-[#eee7fb] text-[#63439a]",
                  "bg-[#fbeada] text-[#9a4c19]",
                ][index % 3])}>
                  <Artwork size={21} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="text-[10px] leading-tight font-bold">{arabic ? translation : english}</span>
              </button>
            ))}
          </div>
          )}
        </div>
      </div>
    </Phone>
  );
}

const previewLabels = {
  "angel-talk": ["English home screen", "Arabic home screen"],
  bloomlearn: ["Plant lesson", "Water cycle lesson"],
  "bloom-focus": ["Feelings check-in", "Focus exercise"],
  "nexia-bridge": ["Home tasks", "Progress"],
} as const;

export function AppPhonePair({ slug, size = "default" }: { slug: keyof typeof phones; size?: "default" | "large" }) {
  const [selection, setSelection] = useState<0 | 1 | null>(null);
  const Device = phones[slug];
  const angel = slug === "angel-talk";

  return (
    <div className="relative z-10 grid w-full min-w-0 justify-items-center @container">
      <div
        role="group"
        aria-label="Phone previews"
        className={cx(
          "flex w-max items-start pt-6 pb-9",
          size === "large"
            ? "px-2 [zoom:clamp(0.36,calc(100cqw/480px),1.04)]"
            : "px-5 [zoom:clamp(0.36,calc(100cqw/510px),0.96)]"
        )}
      >
        {([0, 1] as const).map((index) => {
          const front = index === (selection ?? 0);
          return (
            <div
              key={index}
              className={cx(
                "relative",
                index === 0 ? "-rotate-4 [--orbit-out:-38px]" : "rotate-4 [--orbit-out:38px]",
                index === 1 && (size === "large" ? "-ml-16" : "-ml-12"),
                front ? "z-10" : "z-0 translate-y-9 scale-[0.91]",
                selection !== null && (front ? "app-phone-forward" : "app-phone-back")
              )}
            >
              <div inert={!front}>
                {angel
                  ? <AngelTalkHomePhone language={index === 0 ? "en" : "ar"} />
                  : <Device alternate={index === 1} />}
              </div>
              <button
                type="button"
                aria-label={`Bring ${previewLabels[slug][index]} forward`}
                aria-pressed={front}
                tabIndex={front ? -1 : 0}
                onClick={() => setSelection(index)}
                className={cx(
                  "absolute inset-0 rounded-[44px]",
                  front ? "pointer-events-none" : "cursor-pointer"
                )}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const phones = {
  "angel-talk": AngelTalkPhone,
  bloomlearn: BloomLearnPhone,
  "bloom-focus": BloomFocusPhone,
  "nexia-bridge": NexiaBridgePhone,
} as const;
