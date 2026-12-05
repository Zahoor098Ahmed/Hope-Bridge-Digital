"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Angry,
  Bone,
  Check,
  Frown,
  Moon,
  Pause,
  PartyPopper,
  Smile,
  SmilePlus,
  Play,
  Sparkles,
  Trash2,
  Video,
  Volume2,
  X,
  Zap,
} from "lucide-react";
import { cx } from "./ui";
import { speak } from "@/lib/speak";
import { lessons as bloomLessons, subjects as bloomSubjects } from "@/lib/bloomlearn-lessons";
import { SceneView } from "./bloomlearn/SceneView";
import { Emoji } from "./Emoji";

function Phone({ children, className, label, language = "en" }: { children: ReactNode; className?: string; label: string; language?: "en" | "ar" }) {
  return (
    <div
      className={cx(
        !className?.includes("absolute") && "relative",
        // iPhone 17 Pro style: brushed aluminium frame with a soft specular sweep
        "w-[258px] shrink-0 rounded-[50px] bg-[linear-gradient(140deg,#eef0f5_0%,#9aa2b2_22%,#d5d9e3_48%,#7b8394_72%,#c3c8d4_100%)] p-[3px] shadow-phone transition-transform duration-300 hover:[animation-play-state:paused]",
        className
      )}
      role="region"
      aria-label={label}
    >
      {/* side hardware: action button, volume up / down, power, camera control */}
      <span aria-hidden="true" className="absolute top-[88px] -left-[2.5px] h-[18px] w-[3px] rounded-l-[2px] bg-[linear-gradient(90deg,#8b93a3,#d5d9e3)]" />
      <span aria-hidden="true" className="absolute top-[124px] -left-[2.5px] h-[36px] w-[3px] rounded-l-[2px] bg-[linear-gradient(90deg,#8b93a3,#d5d9e3)]" />
      <span aria-hidden="true" className="absolute top-[170px] -left-[2.5px] h-[36px] w-[3px] rounded-l-[2px] bg-[linear-gradient(90deg,#8b93a3,#d5d9e3)]" />
      <span aria-hidden="true" className="absolute top-[140px] -right-[2.5px] h-[62px] w-[3px] rounded-r-[2px] bg-[linear-gradient(270deg,#8b93a3,#d5d9e3)]" />
      <span aria-hidden="true" className="absolute top-[300px] -right-[2.5px] h-[44px] w-[3px] rounded-r-[2px] bg-[linear-gradient(270deg,#8b93a3,#d5d9e3)]" />

      {/* black glass bezel */}
      <div className="rounded-[47px] bg-black p-[6px] ring-1 ring-black/80">
        <div lang={language} dir={language === "ar" ? "rtl" : "ltr"} className="relative flex h-[520px] flex-col overflow-hidden rounded-[41px] bg-white font-sans text-xs leading-snug text-[#232546]">
          {/* status bar + Dynamic Island */}
          <div aria-hidden="true" className="relative z-20 flex h-[34px] shrink-0 items-center justify-between px-6 pt-1 text-[#0c0d1c]">
            <span className="w-[54px] text-[11px] font-bold tracking-tight [direction:ltr]">9:41</span>
            <span className="absolute top-[9px] left-1/2 h-[23px] w-[84px] -translate-x-1/2 rounded-full bg-black shadow-[inset_0_0_0_1px_rgb(255_255_255/0.04)]">
              <span className="absolute top-1/2 right-[9px] size-[7px] -translate-y-1/2 rounded-full bg-[#10142a] ring-1 ring-[#1d2447]" />
            </span>
            <span className="flex w-[54px] items-center justify-end gap-[3px] [direction:ltr]">
              <svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor"><rect x="0" y="6.5" width="2.4" height="3.5" rx=".7" /><rect x="4" y="4.5" width="2.4" height="5.5" rx=".7" /><rect x="8" y="2.2" width="2.4" height="7.8" rx=".7" /><rect x="12" y="0" width="2.4" height="10" rx=".7" /></svg>
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M1 3.6a8.6 8.6 0 0 1 12 0" /><path d="M3.3 6a5.3 5.3 0 0 1 7.4 0" /><circle cx="7" cy="8.4" r=".6" fill="currentColor" /></svg>
              <svg width="22" height="10" viewBox="0 0 22 10" fill="none"><rect x=".5" y=".5" width="18" height="9" rx="2.6" stroke="currentColor" opacity=".45" /><rect x="2" y="2" width="14" height="6" rx="1.5" fill="currentColor" /><path d="M20 3.4v3.2c.7-.2 1.2-.9 1.2-1.6s-.5-1.4-1.2-1.6z" fill="currentColor" opacity=".5" /></svg>
            </span>
          </div>
          {children}
          {/* home indicator */}
          <span aria-hidden="true" className="pointer-events-none absolute bottom-[5px] left-1/2 z-20 h-[4px] w-[92px] -translate-x-1/2 rounded-full bg-[#0c0d1c]/85" />
          {/* glass reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(115deg,rgb(255_255_255/0.2)_0%,transparent_26%)]"
          />
        </div>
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
   2. BloomLearn Phone (video lesson playing, with its stages underneath)
   ─────────────────────────────────────────────────────────────────────────── */

export function BloomLearnPhone({ className, alternate = false }: { className?: string; alternate?: boolean }) {
  const language = alternate ? "ar" : "en";
  const [lesson, setLesson] = useState(bloomLessons[alternate ? 1 : 0]);
  const [i, setI] = useState(0);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const scene = lesson.scenes[i];
  const caption = scene.lines[0][language];

  function selectLesson(nextLesson: typeof lesson) {
    setLesson(nextLesson);
    setI(0);
    setLibraryOpen(false);
  }

  // Step through the lesson's stages like a playing video (paused in Calm mode).
  useEffect(() => {
    if (!playing || libraryOpen) return;
    const id = setInterval(() => {
      if (document.documentElement.dataset.calm === "true") return;
      setI((n) => (n + 1) % lesson.scenes.length);
    }, 4000);
    return () => clearInterval(id);
  }, [lesson, playing, libraryOpen]);

  return (
    <Phone className={className} language={language} label={alternate ? "دروس بلوم ليرن" : "BloomLearn lesson preview"}>
      <ScreenHead
        title="BloomLearn"
        right={
          <button type="button" aria-expanded={libraryOpen} onClick={() => setLibraryOpen(!libraryOpen)} className="flex cursor-pointer items-center gap-1 rounded-full bg-[#12a37b]/10 px-2 py-0.5 text-[9.5px] font-bold text-[#0d6e50]">
            <Video size={10} aria-hidden="true" /> {alternate ? "الدروس" : "Lessons"}
          </button>
        }
      />
      <ScreenBody>
        <div className="grid grid-cols-3 gap-1 text-center text-[9.5px] font-bold">
          {bloomSubjects.map((subject) => (
            <button type="button" key={subject.id} aria-pressed={subject.id === lesson.subject} onClick={() => {
              const nextLesson = bloomLessons.find((item) => item.subject === subject.id);
              if (nextLesson) selectLesson(nextLesson);
            }} className={cx("cursor-pointer rounded-lg px-1 py-1", subject.id === lesson.subject ? "bg-[#e3f7ef] text-[#0d6e50]" : "bg-black/[0.04] text-[#6e7191]")}>
              {subject.emoji} {subject.label[language]}
            </button>
          ))}
        </div>
        {libraryOpen ? (
          <div className="grid gap-1 overflow-y-auto">
            {bloomLessons.map((item) => (
              <button type="button" key={item.id} onClick={() => selectLesson(item)} className="cursor-pointer rounded-lg bg-[#e3f7ef] p-2 text-start font-bold text-[#0d6e50]">
                {item.thumb} {item.title[language]}
              </button>
            ))}
          </div>
        ) : <>
        <div>
          <div className="text-[9px] font-semibold text-[#6e7191]">{lesson.grade[language]} · {lesson.chapter[language]}</div>
          <div className="text-[12px] font-extrabold">{lesson.title[language]}</div>
        </div>
        <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-black [container-type:inline-size]">
          <SceneView key={`${lesson.id}-${i}`} scene={scene} lang={language} camera={{ animation: "cam-in 4s linear both", animationPlayState: playing ? "running" : "paused" }} className="animate-scene-in" />
          <div className="absolute inset-x-[5%] bottom-[6%] text-center">
            <span className="rounded-md bg-black/60 px-1.5 py-0.5 text-[8.5px] leading-tight font-semibold text-white">{caption}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/25">
            <div className="h-full bg-[#34d399] transition-all duration-700" style={{ width: `${((i + 1) / lesson.scenes.length) * 100}%` }} />
          </div>
        </div>
        <div className="flex justify-end gap-1">
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? (alternate ? "إيقاف مؤقت" : "Pause lesson") : (alternate ? "تشغيل" : "Play lesson")} className="grid size-7 cursor-pointer place-items-center rounded-lg bg-[#e3f7ef] text-[#0d6e50]">
            {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => speak(caption)} aria-label={alternate ? "استمع إلى الشرح" : "Read current caption aloud"} className="grid size-7 cursor-pointer place-items-center rounded-lg bg-[#e3f7ef] text-[#0d6e50]">
            <Volume2 size={14} aria-hidden="true" />
          </button>
        </div>
        <div className="grid gap-1 overflow-y-auto">
          {lesson.scenes.map((s, k) => (
            <button type="button"
              key={k}
              aria-current={k === i ? "step" : undefined}
              onClick={() => { setI(k); setPlaying(false); }}
              className={cx(
                "flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-start text-[10px] font-bold",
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
              {s.title[language]}
            </button>
          ))}
        </div>
        </>}
      </ScreenBody>
    </Phone>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   3. Bloom Focus Phone (Pediatric Attention Training with Adaptive Feedback)
   ─────────────────────────────────────────────────────────────────────────── */

export function BloomFocusPhone({ className, alternate = false, showStart = true }: { className?: string; alternate?: boolean; showStart?: boolean }) {
  const language = alternate ? "ar" : "en";
  const t = (en: string, ar: string) => alternate ? ar : en;
  const [activeFeeling, setActiveFeeling] = useState<string>("focused");
  const [score, setScore] = useState(15);
  const [gameActive, setGameActive] = useState(alternate);
  const [tappedTargets, setTappedTargets] = useState<number[]>([]);

  const feelings = [
    { id: "focused", label: t("Happy", "سعيد"), icon: Smile, quote: t("Yay, you feel happy! Let's play today's 4 games.", "أنت سعيد! هيا نبدأ تمرين اليوم.") },
    { id: "calm", label: t("Calm", "هادئ"), icon: SmilePlus, quote: t("Nice and calm. You're ready to focus!", "أنت هادئ ومستعد للتركيز!") },
    { id: "energetic", label: t("Excited", "متحمّس"), icon: PartyPopper, quote: t("So excited! Let's use that energy in Flash Match.", "أنت متحمّس! لنستخدم نشاطك في التمرين.") },
    { id: "tired", label: t("Tired", "متعب"), icon: Moon, quote: t("It's okay to feel tired. Let's breathe together first.", "لا بأس أن تشعر بالتعب. لنتنفس معًا أولًا.") },
    { id: "worried", label: t("Worried", "قلق"), icon: Frown, quote: t("I'm here with you. Let's visit the Calm Corner first.", "أنا هنا معك. لنبدأ بلحظة هدوء.") },
    { id: "grumpy", label: t("Grumpy", "منزعج"), icon: Angry, quote: t("Grumpy days happen. A little breathing will help.", "قد نشعر بالانزعاج أحيانًا. التنفس بهدوء قد يساعد.") },
  ];

  const currentFeeling = feelings.find((f) => f.id === activeFeeling) || feelings[0];

  const handleTargetClick = (idx: number) => {
    if (tappedTargets.includes(idx)) return;
    setTappedTargets((prev) => [...prev, idx]);
    setScore((s) => s + 1);
    speak(t("Target hit!", "أصبت الهدف!"));
  };

  return (
    <Phone className={className} language={language} label={t("Bloom Focus attention exercise", "تمرين التركيز من بلوم فوكس")}>
      <ScreenHead
        title="Bloom Focus"
        right={
          <span className="flex items-center gap-1 rounded-full bg-[#ef7d4f]/15 px-2 py-0.5 text-[9.5px] font-extrabold text-[#ef7d4f]">
            <Sparkles size={10} />
            <span>{t("Score:", "النقاط:")} {score}</span>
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

            <div className="px-0.5 text-[10.5px] font-bold text-[#232546]">{t("How are you feeling today?", "كيف تشعر اليوم؟")}</div>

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
                  speak(t("Sustained attention exercise started.", "بدأ تمرين التركيز."));
                }}
                className="mt-auto flex items-center justify-center gap-1.5 rounded-full bg-[#ef7d4f] py-2 text-center text-[11px] font-bold text-white shadow-xs hover:bg-[#d96637] active:scale-95 cursor-pointer"
              >
                <Play size={12} fill="currentColor" />
                <span>{t("Let's go!", "هيا بنا!")}</span>
              </button>
            )}
          </>
        ) : (
          <div className="flex flex-col h-full justify-between py-1 text-center">
            <div className="rounded-xl bg-[#fff0e8] p-2 text-[10.5px] font-bold text-[#b34015]">
              {t("Sustained Visual Focus: Tap active targets", "التركيز البصري: اضغط على الأهداف النشطة")}
            </div>

            <div className="grid grid-cols-3 gap-2 my-auto px-1">
              {[0, 1, 2].map((idx) => {
                const hit = tappedTargets.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleTargetClick(idx)}
                    disabled={hit}
                    aria-label={t("Target", "الهدف") + " " + (idx + 1)}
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

            <div role="status" className="text-[10.5px] font-bold text-muted">
              {tappedTargets.length === 3 ? t("All targets hit", "تم اختيار كل الأهداف") : `${t("Targets", "الأهداف")}: ${tappedTargets.length} / 3`}
            </div>

            <button
              type="button"
              onClick={() => setGameActive(false)}
              disabled={tappedTargets.length !== 3}
              className="mt-2 rounded-full bg-[#232546] py-1.5 text-center text-[10px] font-bold text-white hover:bg-black active:scale-95 cursor-pointer disabled:cursor-default disabled:opacity-50"
            >
              {t("Complete Exercise", "إنهاء التمرين")}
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
  const language = alternate ? "ar" : "en";
  const t = (en: string, ar: string) => alternate ? ar : en;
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
    <Phone className={className} language={language} label={t("Nexia Bridge clinical portal", "البوابة السريرية من نيكسيا بريدج")}>
      <ScreenHead
        title="Nexia Bridge"
        right={
          <span className="rounded-full bg-[#4f46e5]/10 px-1.5 py-0.5 text-[9px] font-bold text-[#4f46e5]">
            {t("Clinical Portal", "البوابة السريرية")}
          </span>
        }
      />
      <ScreenBody>
        {/* Child Record Header */}
        <div className="flex items-center gap-2 rounded-xl bg-[#f4eee6] p-2 border border-[#e8e2d9]/60 shrink-0">
          <span className="grid size-7 place-items-center rounded-full bg-[#4f46e5] text-xs font-bold text-white">{t("A", "آ")}</span>
          <span className="leading-tight">
            <span className="block font-bold text-xs text-ink">{t("Adam · Age 6", "آدم · ٦ سنوات")}</span>
            <span className="text-[9px] text-[#6e7191]">{t("Care Team: ABA · SLP · OT", "فريق الرعاية: السلوك · النطق · العلاج الوظيفي")}</span>
          </span>
          <span className="ms-auto rounded-full bg-emerald-100 px-1.5 py-0.5 text-[8.5px] font-bold text-emerald-800">
            {t("Active", "نشط")}
          </span>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {tab === "home" && (
            <div className="grid gap-2">
              <div className="rounded-xl border border-line bg-surface p-2.5 shadow-2xs">
                <div className="mb-1 flex justify-between text-[10px] font-bold">
                  <span>{t("Home Practice Completion", "إنجاز التدريب المنزلي")}</span>
                  <span aria-live="polite" className="text-[#4f46e5]">{doneCount} / 3 {t("Tasks", "مهام")}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-black/5 mb-2">
                  <div
                    className="h-full rounded-full bg-[#4f46e5] transition-all duration-300"
                    style={{ width: `${(doneCount / 3) * 100}%` }}
                  />
                </div>
                <div className="grid gap-1.5 text-[10px]">
                  {[
                    t("Request using picture tile", "تقديم طلب باستخدام بطاقة مصورة"),
                    t("Independent tooth brushing (5 steps)", "تنظيف الأسنان باستقلالية (٥ خطوات)"),
                    t("Identify 3 emotions during play", "التعرف على ٣ مشاعر أثناء اللعب"),
                  ].map((t, idx) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleTask(idx)}
                      aria-pressed={tasks[idx]}
                      className="flex items-center gap-2 text-start cursor-pointer transition active:scale-98"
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
                <span className="font-bold text-[#4f46e5] block mb-0.5">{t("Sara SLP (Speech Therapist):", "سارة (أخصائية النطق):")}</span>
                {t("Adam mastered two-word spontaneous requests today using visual symbols.", "أتقن آدم اليوم تقديم طلبات تلقائية من كلمتين باستخدام الرموز المصورة.")}
                {replied ? (
                  <span role="status" className="mt-1 block font-bold text-[#12a37b]">{t("Acknowledged.", "تم تأكيد الاستلام.")}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setReplied(true)}
                    className="mt-1.5 block rounded-md bg-[#4f46e5] px-2 py-0.5 text-[8.5px] font-bold text-white hover:bg-[#3f38c9] cursor-pointer"
                  >
                    {t("Confirm & Acknowledge", "تأكيد الاستلام")}
                  </button>
                )}
              </div>
            </div>
          )}

          {tab === "progress" && (
            <div className="grid gap-2 text-[9.5px]">
              <div className="rounded-xl border border-line bg-surface p-2 shadow-2xs">
                <div className="flex justify-between font-bold mb-1">
                  <span>{t("ABA Target Acquisition", "تحقيق أهداف تحليل السلوك")}</span>
                  <span className="text-[#4f46e5]">88%</span>
                </div>
                <div className="h-1 rounded-full bg-black/5 overflow-hidden">
                  <div className="h-full bg-[#4f46e5] w-[88%]" />
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface p-2 shadow-2xs">
                <div className="flex justify-between font-bold mb-1">
                  <span>{t("Speech & Language Goals", "أهداف النطق واللغة")}</span>
                  <span className="text-[#12a37b]">92%</span>
                </div>
                <div className="h-1 rounded-full bg-black/5 overflow-hidden">
                  <div className="h-full bg-[#12a37b] w-[92%]" />
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface p-2 shadow-2xs">
                <div className="flex justify-between font-bold mb-1">
                  <span>{t("Occupational Therapy Regulation", "التنظيم في العلاج الوظيفي")}</span>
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
                <span className="rounded bg-emerald-100 px-1 py-0.2 text-[8px] font-bold text-emerald-800">{t("Achieved", "متحقق")}</span>
                <p className="mt-1 font-bold text-ink">{t("Two-word spontaneous requests", "طلبات تلقائية من كلمتين")}</p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-2">
                <span className="rounded bg-blue-100 px-1 py-0.2 text-[8px] font-bold text-blue-800">{t("In Progress", "قيد التقدم")}</span>
                <p className="mt-1 font-bold text-ink">{t("Turn-taking during tabletop games", "تبادل الأدوار في ألعاب الطاولة")}</p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-2">
                <span className="rounded bg-purple-100 px-1 py-0.2 text-[8px] font-bold text-purple-800">{t("In Progress", "قيد التقدم")}</span>
                <p className="mt-1 font-bold text-ink">{t("Independent task sequencing", "تنفيذ خطوات المهمة باستقلالية")}</p>
              </div>
            </div>
          )}

          {tab === "messages" && (
            <div className="grid gap-1.5 text-[9.5px]">
              <div className="rounded-xl bg-[#eef0ff] p-2 leading-relaxed">
                <span className="font-bold text-[#4f46e5] block text-[8.5px]">{t("Speech Therapist (SLP)", "أخصائية النطق واللغة")}</span>
                {t("We practiced naming actions with BloomLearn visual prompts today.", "تدربنا اليوم على تسمية الأفعال باستخدام صور بلوم ليرن.")}
              </div>
              <div className="rounded-xl bg-[#f0fdf4] p-2 leading-relaxed ms-3 border border-emerald-100">
                <span className="font-bold text-[#12a37b] block text-[8.5px]">{t("Parent Note", "ملاحظة ولي الأمر")}</span>
                {t("Adam demonstrated the same words at home during dinner!", "استخدم آدم الكلمات نفسها في المنزل وقت العشاء!")}
              </div>
            </div>
          )}
        </div>

        {/* Tab Bar Navigation */}
        <div className="mt-auto grid grid-cols-4 rounded-xl border border-line p-0.5 text-center text-[9px] font-bold bg-surface">
          {nexiaTabs.map(([label, tKey]) => (
            <button
              key={tKey}
              type="button"
              onClick={() => setTab(tKey)}
              aria-current={tab === tKey ? "page" : undefined}
              className={cx(
                "rounded-lg py-1 transition cursor-pointer",
                tab === tKey ? "bg-[#eef0ff] text-[#4f46e5] font-extrabold" : "text-[#6e7191] hover:text-ink"
              )}
            >
              {t(label, { home: "الرئيسية", progress: "التقدّم", targets: "الأهداف", messages: "الفريق" }[tKey])}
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

type AngelWord = { artwork: string; en: string; ar: string; pronunciation?: string };
type AngelFolder = { artwork: string | readonly [string, string, string]; en: string; ar: string };
type AngelGroup = AngelFolder & { words: AngelWord[]; voice?: string };
type AngelCategory = AngelGroup | (AngelFolder & { groups: AngelGroup[] });

const angelFolderColors = [
  ["bg-[#e8eafb]", "text-[#28655b]"],
  ["bg-[#e5f0de]", "text-[#346bc0]"],
  ["bg-[#eee7fa]", "text-[#98641f]"],
  ["bg-[#e2f0fc]", "text-[#714aa4]"],
  ["bg-[#ddf2eb]", "text-[#417c44]"],
  ["bg-[#fff0d6]", "text-[#a54e50]"],
];

function AngelFolderArtwork({ artwork }: { artwork: AngelFolder["artwork"] }) {
  if (typeof artwork === "string") {
    if (artwork === "shapes") {
      return (
        <span aria-hidden="true" className="relative h-9 w-16">
          <span className="absolute bottom-0.5 left-0 size-6 rounded-md bg-[#58a3d5]" />
          <span className="absolute right-0 bottom-0.5 border-x-[13px] border-b-[31px] border-x-transparent border-b-[#f8c54f]" />
          <span className="absolute bottom-0 left-[17px] size-7 rounded-full border-2 border-white/70 bg-[#dc9385]" />
        </span>
      );
    }
    return <Emoji e={artwork} size={40} className="saturate-[.54] contrast-90" />;
  }

  const block = "grid size-5 place-items-center rounded-[4px] border-2 font-extrabold leading-none shadow-[2px_2px_0_#0002]";
  return (
    <span aria-hidden="true" dir="ltr" className="grid grid-cols-2 gap-x-0.5 text-[13px]">
      <span className={cx(block, "col-span-2 justify-self-center border-[#dc9385] bg-[#fcf1eb] text-[#995a4f]")}>{artwork[0]}</span>
      <span className={cx(block, "border-[#46aa9d] bg-[#effbf6] text-[#21766d]")}>{artwork[1]}</span>
      <span className={cx(block, "border-[#edb645] bg-[#fff9e1] text-[#946000]")}>{artwork[2]}</span>
    </span>
  );
}

function angelWords(entries: [artwork: string, en: string, ar: string][]): AngelWord[] {
  return entries.map(([artwork, en, ar]) => ({ artwork, en, ar }));
}

const englishLetterNames = "Ay Bee See Dee Ee Ef Gee Aitch Eye Jay Kay El Em En Oh Pee Cue Ar Ess Tee You Vee Double-you Ex Why Zee".split(" ");
const englishLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const arabicLetterNames = "ألف باء تاء ثاء جيم حاء خاء دال ذال راء زاي سين شين صاد ضاد طاء ظاء عين غين فاء قاف كاف لام ميم نون هاء واو ياء".split(" ");
const frenchLetterNames = [
  "a", "bé", "cé", "dé", "e", "effe", "gé", "ache", "i", "ji", "ka", "elle", "emme",
  "enne", "o", "pé", "ku", "erre", "esse", "té", "u", "vé", "double vé", "iks", "i grec", "zède",
  "a accent grave", "a accent circonflexe", "a et e liés", "cé cédille",
  "e accent aigu", "e accent grave", "e accent circonflexe", "e tréma", "i accent circonflexe", "i tréma",
  "o accent circonflexe", "e dans l’o", "u accent grave", "u accent circonflexe", "u tréma", "i grec tréma",
];

function letterCards(letters: string, names: string[] = []): AngelWord[] {
  return [...letters].map((letter, index) => ({
    artwork: letter,
    en: letter,
    ar: letter,
    pronunciation: names[index],
  }));
}

function numeralCards(arabic: boolean): AngelWord[] {
  const format = new Intl.NumberFormat(arabic ? "ar-SA-u-nu-arab" : "en-US");
  return Array.from({ length: 101 }, (_, number) => {
    const digit = format.format(number);
    return { artwork: digit, en: digit, ar: digit };
  });
}

const angelCategories: AngelCategory[] = [
  {
    artwork: ["A", "B", "1"], en: "Alphabets and Numerals", ar: "الحروف والأرقام",
    groups: [
      { artwork: ["أ", "ب", "ت"], en: "Arabic Alphabets", ar: "الحروف العربية", words: letterCards("ابتثجحخدذرزسشصضطظعغفقكلمنهوي", arabicLetterNames), voice: "ar-SA" },
      { artwork: ["١", "٢", "٣"], en: "Arabic Numerals", ar: "الأرقام العربية", words: numeralCards(true), voice: "ar-SA" },
      { artwork: ["A", "B", "C"], en: "English Alphabets uppercase", ar: "الحروف الإنجليزية الكبيرة", words: letterCards(englishLetters, englishLetterNames), voice: "en-US" },
      { artwork: ["a", "b", "c"], en: "English Alphabets lowercase", ar: "الحروف الإنجليزية الصغيرة", words: letterCards(englishLetters.toLowerCase(), englishLetterNames), voice: "en-US" },
      { artwork: ["1", "2", "3"], en: "English Numerals", ar: "الأرقام الإنجليزية", words: numeralCards(false), voice: "en-US" },
      { artwork: ["À", "É", "Ç"], en: "French Alphabet", ar: "الحروف الفرنسية", words: letterCards(englishLetters + "ÀÂÆÇÉÈÊËÎÏÔŒÙÛÜŸ", frenchLetterNames), voice: "fr-FR" },
    ],
  },
  { artwork: "🦁", en: "Animals", ar: "الحيوانات", words: angelWords([
    ["🐱", "Cat", "قطة"], ["🐶", "Dog", "كلب"], ["🦁", "Lion", "أسد"], ["🐘", "Elephant", "فيل"], ["🐪", "Camel", "جمل"], ["🐬", "Dolphin", "دلفين"],
    ["🐰", "Rabbit", "أرنب"], ["🐴", "Horse", "حصان"], ["🐮", "Cow", "بقرة"], ["🐦", "Bird", "طائر"],
  ]) },
  { artwork: "shapes", en: "Attributes", ar: "الصفات", words: angelWords([
    ["🔵", "Big", "كبير"], ["🔹", "Small", "صغير"], ["🔥", "Hot", "حار"], ["❄️", "Cold", "بارد"], ["🟥", "Red", "أحمر"], ["🟢", "Green", "أخضر"],
    ["🟦", "Blue", "أزرق"], ["🟨", "Yellow", "أصفر"], ["⚪", "Round", "مستدير"], ["⬛", "Square", "مربع"],
  ]) },
  { artwork: "🧍", en: "Body", ar: "الجسم", words: angelWords([
    ["/angel-words/head.webp", "Head", "رأس"], ["/angel-words/foot.webp", "Foot", "قدم"], ["/angel-words/hand.webp", "Hand", "يد"], ["/angel-words/ear.webp", "Ear", "أذن"], ["/angel-words/eye.webp", "Eye", "عين"], ["/angel-words/nose.webp", "Nose", "أنف"],
    ["👄", "Mouth", "فم"], ["🦷", "Tooth", "سن"], ["🦵", "Leg", "ساق"], ["💪", "Arm", "ذراع"],
  ]) },
  { artwork: "📅", en: "Calendar", ar: "التقويم", words: angelWords([
    ["📍", "Today", "اليوم"], ["➡️", "Tomorrow", "غدًا"], ["⬅️", "Yesterday", "أمس"], ["🗓️", "Week", "أسبوع"],
    ["📅", "Day", "يوم"], ["🗓️", "Month", "شهر"], ["📆", "Year", "سنة"], ["🌅", "Morning", "صباح"], ["🌙", "Night", "ليل"],
  ]) },
  { artwork: "👕", en: "Clothing and Accessories", ar: "الملابس والإكسسوارات", words: angelWords([
    ["/angel-words/shirt.webp", "Shirt", "قميص"], ["/angel-words/trousers.webp", "Trousers", "بنطال"], ["/angel-words/shoes.webp", "Shoes", "حذاء"], ["/angel-words/cap.webp", "Cap", "قبعة"],
    ["/angel-words/jacket.webp", "Jacket", "سترة"], ["/angel-words/socks.webp", "Socks", "جوارب"],
    ["/angel-words/backpack.webp", "Backpack", "حقيبة ظهر"], ["/angel-words/sunglasses.webp", "Sunglasses", "نظارة شمسية"],
    ["/angel-words/scarf.webp", "Scarf", "وشاح"], ["/angel-words/belt.webp", "Belt", "حزام"],
    ["/angel-words/watch.webp", "Watch", "ساعة يد"], ["/angel-words/umbrella.webp", "Umbrella", "مظلة"],
    ["/angel-words/glove.webp", "Baseball glove", "قفاز بيسبول"], ["/angel-words/winter-hat.webp", "Winter hat", "قبعة شتوية"],
  ]) },
  { artwork: "👣", en: "Actions", ar: "الأفعال", words: angelWords([
    ["🚶", "Walk", "امشِ"], ["🧍", "Stand", "قف"], ["🏃", "Run", "اركض"], ["👏", "Clap", "صفق"],
    ["🪑", "Sit", "اجلس"], ["🦘", "Jump", "اقفز"], ["👋", "Wave", "لوّح"], ["📖", "Read", "اقرأ"], ["✍️", "Write", "اكتب"], ["😴", "Sleep", "نَمْ"],
  ]) },
  { artwork: "🎮", en: "Play", ar: "الألعاب", words: angelWords([
    ["🎮", "Game", "لعبة"], ["⚽", "Play", "العب"], ["🧩", "Puzzle", "أحجية"], ["🧸", "Teddy bear", "دب دمية"],
    ["🏀", "Ball", "كرة"], ["🪁", "Kite", "طائرة ورقية"], ["🪀", "Yo-yo", "يويو"], ["🎲", "Dice", "نرد"], ["🖍️", "Crayons", "ألوان شمعية"], ["🛝", "Slide", "زحليقة"],
  ]) },
  { artwork: "📍", en: "Places", ar: "الأماكن", words: angelWords([
    ["🏠", "Home", "المنزل"], ["🏫", "School", "المدرسة"], ["🏥", "Hospital", "المستشفى"], ["🌳", "Park", "الحديقة"],
    ["📚", "Library", "مكتبة"], ["🏖️", "Beach", "شاطئ"], ["🛒", "Supermarket", "سوبر ماركت"], ["🍽️", "Restaurant", "مطعم"],
  ]) },
  { artwork: "🍎", en: "Food and drinks", ar: "الأطعمة والمشروبات", words: angelWords([
    ["/angel-words/apple.webp", "Apple", "تفاحة"], ["/angel-words/water.webp", "Water", "ماء"], ["🍌", "Banana", "موز"], ["🥛", "Milk", "حليب"],
    ["🍞", "Bread", "خبز"], ["🍚", "Rice", "أرز"], ["🧀", "Cheese", "جبن"], ["🥚", "Egg", "بيضة"], ["🍇", "Grapes", "عنب"], ["🧃", "Juice", "عصير"],
  ]) },
  { artwork: "🩺", en: "Health", ar: "الصحة", words: angelWords([
    ["🩺", "Doctor", "طبيب"], ["💊", "Medicine", "دواء"], ["🩹", "Bandage", "ضمادة"], ["🌡️", "Thermometer", "ميزان حرارة"],
    ["🧑‍⚕️", "Nurse", "ممرّض"], ["🚑", "Ambulance", "سيارة إسعاف"], ["🤒", "Fever", "حمّى"], ["🩼", "Crutches", "عكّازات"],
  ]) },
  { artwork: "🔧", en: "Tools", ar: "الأدوات", words: angelWords([
    ["🧰", "Tool", "أداة"], ["🔧", "Fix", "أصلح"], ["🔨", "Hammer", "مطرقة"], ["✂️", "Scissors", "مقص"],
    ["🪛", "Screwdriver", "مفكّ براغي"], ["🪚", "Saw", "منشار"], ["📏", "Ruler", "مسطرة"], ["🖌️", "Paintbrush", "فرشاة طلاء"],
  ]) },
  { artwork: "🏠", en: "Home", ar: "المنزل", words: angelWords([
    ["🚪", "Door", "باب"], ["🛋️", "Room", "غرفة"], ["🛏️", "Bed", "سرير"], ["🪑", "Chair", "كرسي"],
    ["/angel-words/toothbrush.webp", "Toothbrush", "فرشاة أسنان"], ["/angel-words/hairbrush.webp", "Hairbrush", "فرشاة شعر"],
    ["🪟", "Window", "نافذة"], ["🛋️", "Sofa", "أريكة"], ["🔑", "Key", "مفتاح"], ["💡", "Light", "ضوء"],
  ]) },
];

export function AngelTalkPhone({ className, alternate = false, showLanguageSwitch = false }: {
  className?: string;
  alternate?: boolean;
  showLanguageSwitch?: boolean;
}) {
  const [language, setLanguage] = useState<"ar" | "en">(alternate ? "ar" : "en");
  return (
    <AngelTalkHomePhone
      key={language}
      className={className}
      language={language}
      onLanguageChange={showLanguageSwitch ? () => setLanguage(language === "en" ? "ar" : "en") : undefined}
    />
  );
}

function AngelTalkHomePhone({ language, className, onLanguageChange }: {
  language: "ar" | "en";
  className?: string;
  onLanguageChange?: () => void;
}) {
  const arabic = language === "ar";
  const [category, setCategory] = useState<AngelCategory | null>(null);
  const [group, setGroup] = useState<AngelGroup | null>(null);
  const [selection, setSelection] = useState<{ label: string; speech: string; voice: string }[]>([]);
  const active = group ?? category;
  const folders = !category ? angelCategories : !group && "groups" in category ? category.groups : null;
  const words = active && "words" in active ? active.words : null;
  const title = active?.[language] ?? (arabic ? "الفئات" : "Categories");
  const sentence = selection.map(({ label }) => label).join(" ");
  const defaultVoice = arabic ? "ar-SA" : "en-US";

  function goBack() {
    if (group) setGroup(null);
    else setCategory(null);
  }

  function addWord(word: AngelWord) {
    const label = word[language];
    const speech = word.pronunciation ?? label;
    const voice = group?.voice ?? defaultVoice;
    setSelection((previous) => [...previous, { label, speech, voice }]);
    speak(speech, undefined, voice);
  }

  function speakSentence() {
    const first = selection[0];
    if (!first) return;
    const voice = selection.every((word) => word.voice === first.voice) ? first.voice : defaultVoice;
    speak(selection.map((word) => word.speech).join(" "), undefined, voice);
  }

  return (
    <Phone className={className} language={language} label={arabic ? "الفئات في أنجل توك" : "Angel Talk categories"}>
      <div lang={language} dir={arabic ? "rtl" : "ltr"} className="flex min-h-0 flex-1 flex-col bg-[#f7f4eb]">
        <div className="flex shrink-0 items-center justify-between gap-2 bg-[#185949] px-3 py-3 text-white">
          <div>
            <span className="block text-[10px] font-medium">{arabic ? "مساء الخير" : "Good evening"}</span>
            <strong className="text-xl">Abu Bakar</strong>
          </div>
          {onLanguageChange && (
            <button type="button" lang={arabic ? "en" : "ar"} onClick={onLanguageChange} className="shrink-0 cursor-pointer rounded-full bg-white/15 px-2.5 py-1.5 text-[10px] font-bold hover:bg-white/25">
              {arabic ? "English" : "عربي"}
            </button>
          )}
        </div>
        <div className="shrink-0 px-2.5 pt-2.5">
          <div className="mb-2 flex items-center gap-2">
            {category && (
              <button type="button" onClick={goBack} className="shrink-0 cursor-pointer rounded-lg bg-white px-2 py-1 font-semibold">
                {arabic ? "رجوع" : "Back"}
              </button>
            )}
            <h3 className="text-sm font-bold">{title}</h3>
          </div>
        </div>
        {category && (
          <div className="mx-2.5 mb-2 flex shrink-0 items-start gap-2 rounded-xl border border-[#dbe6e0] bg-white p-2">
            <div className="min-w-0 flex-1">
              <p aria-live="polite" aria-atomic="true" dir="auto" className="max-h-10 overflow-y-auto break-words font-semibold text-[#315d51]">
                {sentence || (arabic ? "اضغط على الصور لتكوين جملة" : "Tap pictures to build a sentence")}
              </p>
              {selection.length > 0 && (
                <div className="mt-1.5 flex max-h-16 flex-wrap gap-1 overflow-y-auto overscroll-contain">
                  {selection.map(({ label }, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={arabic ? `إزالة ${label}` : `Remove ${label}`}
                      onClick={() => setSelection((previous) => previous.filter((_, position) => index !== position))}
                      className="inline-flex max-w-full cursor-pointer items-center gap-1 rounded-md bg-[#e5f4ee] px-1.5 py-1 font-bold text-[#185949]"
                    >
                      <bdi className="truncate">{label}</bdi>
                      <X size={11} aria-hidden="true" className="shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex shrink-0 gap-1">
              <button
                type="button"
                aria-label={arabic ? "حذف كل الكلمات" : "Clear all selected words"}
                disabled={!selection.length}
                onClick={() => setSelection([])}
                className="grid size-7 cursor-pointer place-items-center rounded-md bg-[#eee0cb] text-[#76542d] disabled:cursor-default disabled:opacity-50"
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={arabic ? "انطق الجملة" : "Speak sentence"}
                disabled={!selection.length}
                onClick={speakSentence}
                className="grid size-7 cursor-pointer place-items-center rounded-md bg-[#cfe8dc] text-[#185949] disabled:cursor-default disabled:opacity-50"
              >
                <Volume2 size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
        <div
          key={title}
          role="region"
          aria-label={title}
          tabIndex={0}
          className="min-h-0 flex-1 touch-pan-y overflow-x-hidden overflow-y-auto overscroll-y-contain px-2.5 pb-3 [scrollbar-color:#92b0a2_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#185949]"
        >
          {folders && (
            <div className="grid grid-cols-2 gap-2">
              {folders.map((folder, index) => (
                <button
                  key={folder.en}
                  type="button"
                  onClick={() => category && "words" in folder ? setGroup(folder) : setCategory(folder)}
                  className="flex min-h-24 cursor-pointer flex-col items-center gap-1.5 rounded-xl border border-transparent bg-white p-1.5 text-center hover:border-[#185949]/40"
                >
                  <span className={cx("grid h-12 w-full place-items-center rounded-lg", angelFolderColors[index % angelFolderColors.length][0])}>
                    <AngelFolderArtwork artwork={folder.artwork} />
                  </span>
                  <span className={cx("w-full rounded-md py-0.5 text-[11px] leading-tight font-bold", category ? "bg-[#28655b] text-white" : angelFolderColors[index % angelFolderColors.length][1])}>{folder[language]}</span>
                </button>
              ))}
            </div>
          )}
          {words && (
            <div className="grid grid-cols-2 gap-2">
              {words.map((word) => {
                const label = word[language];
                const pronunciation = word.pronunciation;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => addWord(word)}
                    className="flex min-h-[136px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-transparent bg-white p-1.5 text-center font-bold text-[#185949] hover:border-[#185949]/40 hover:bg-[#eef8f4]"
                  >
                    <span className="grid aspect-square w-full place-items-center overflow-hidden rounded-lg bg-[#e5f4ee]">
                      {word.artwork.startsWith("/angel-words/") ? (
                        // eslint-disable-next-line @next/next/no-img-element -- small, pre-sized vocabulary picture
                        <img src={word.artwork} alt="" width={160} height={160} loading="lazy" draggable={false} className="size-full object-cover saturate-[.72]" />
                      ) : word.artwork === "🟥" ? (
                        <span aria-hidden="true" className="size-12 rounded-xl bg-[#ca776d]" />
                      ) : word.artwork === word.en ? (
                        <span aria-hidden="true" className="text-4xl">{word.artwork}</span>
                      ) : (
                        <Emoji e={word.artwork} size={48} className="saturate-[.58] contrast-95" />
                      )}
                    </span>
                    <span lang={group?.voice} dir="auto">{label}{pronunciation && <> (<bdi>{pronunciation}</bdi>)</>}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Phone>
  );
}

export function AppPhonePair({ slug, size = "default" }: { slug: keyof typeof phones; size?: "default" | "large" }) {
  const [selection, setSelection] = useState<0 | 1 | null>(null);
  const Device = phones[slug];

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
              onClickCapture={() => { if (!front) setSelection(index); }}
              onFocusCapture={(event) => { if (!front && event.target.matches(":focus-visible")) setSelection(index); }}
              className={cx(
                "relative",
                index === 0 ? "-rotate-4 [--orbit-out:-38px]" : "rotate-4 [--orbit-out:38px]",
                index === 1 && (size === "large" ? "-ml-16" : "-ml-12"),
                front ? "z-10" : "z-0 translate-y-9 scale-[0.91]",
                selection !== null && (front ? "app-phone-forward" : "app-phone-back")
              )}
            >
              <Device alternate={index === 1} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Angel Artic Phone (speech sound picker, and the /s/ practice ladder)
   ─────────────────────────────────────────────────────────────────────────── */

const articSounds: [string, string, string][] = [
  ["🎈", "/p/", "#ebe7ff"], ["🐻", "/b/", "#d9f7f2"], ["🌙", "/m/", "#fff0c4"], ["🐯", "/t/", "#ffe3e0"],
  ["🐶", "/d/", "#ffe0ec"], ["👃", "/n/", "#d9f7f2"], ["🏠", "/h/", "#ffe3e0"], ["🐺", "/w/", "#ffe0ec"],
];
const articLater: [string, string][] = [["🐍", "/s/"], ["🌈", "/r/"], ["🦷", "/th/"], ["🚂", "/ch/"]];
const articSteps = ["Sound", "Syllables", "Words", "Phrases", "Sentences", "Story"];
type ArticTab = "sounds" | "practice" | "play" | "talk" | "parents";
const articTabs: [ArticTab, string, string][] = [["sounds", "Sounds", "🏠"], ["practice", "Practice", "🎤"], ["play", "Play", "🎮"], ["talk", "Talk", "💬"], ["parents", "Parents", "📊"]];
const talkTiles: [string, string][] = [
  ["🙋", "I"], ["👐", "want"], ["➕", "more"], ["🆘", "help"],
  ["🍽️", "eat"], ["🥤", "drink"], ["🧸", "play"], ["🚶", "go"],
  ["👍", "yes"], ["🙅", "no"], ["🥺", "please"], ["⚽", "ball"],
];

export function AngelArticPhone({ className, alternate = false }: { className?: string; alternate?: boolean }) {
  const [tab, setTab] = useState<ArticTab>(alternate ? "practice" : "sounds");
  const [sound, setSound] = useState("/s/");
  const [place, setPlace] = useState(0);
  const [heard, setHeard] = useState(false);
  const [words, setWords] = useState<string[]>(["I", "want", "drink"]);
  const [spoken, setSpoken] = useState(false);
  const chip = "rounded-full bg-white/25 px-1.5 py-0.5 text-[9px] font-bold";
  const pick = (s: string) => { setSound(s); setHeard(false); setTab("practice"); };

  return (
    <Phone className={className} label="Angel Artic speech sound practice">
      <div className="flex shrink-0 items-center justify-between bg-[#ff6b57] px-3.5 py-2 text-white">
        <span className="leading-tight">
          <span className="block font-head text-[12px] font-bold">Angel Artic</span>
          <span className="block text-[7.5px] font-bold tracking-[0.12em] opacity-90">SPEAK · PLAY · SHINE</span>
        </span>
        <span className="flex gap-1"><span className={chip}>🔥 6 days</span><span className={chip}>⭐ 59</span></span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col bg-[#fffaf0]">
        <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-3 pt-2">
          {tab === "sounds" && (
            <>
              <div className="flex items-center gap-2">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-[18px] shadow-2xs">💬</span>
                <span className="rounded-xl bg-white px-2 py-1.5 text-[10px] font-bold shadow-2xs">Hi Maya! Pick a sound and let&apos;s practise!</span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-[#d8d3ff] text-[9px] font-extrabold">4/5</span>
              </div>
              <div className="flex gap-1 text-[9px] font-bold"><span className="rounded-full bg-[#fff0c4] px-2 py-0.5">⭐ 59</span><span className="rounded-full bg-[#fff0c4] px-2 py-0.5">✨ 320 XP</span><span className="rounded-full bg-[#ffe3e0] px-2 py-0.5">🔥 6 days</span></div>
              <button type="button" onClick={() => pick("/p/")} className="cursor-pointer rounded-xl bg-[#ff6b57] py-2 text-[10px] font-extrabold text-white active:scale-95">▶ Continue /p/ · Phrases</button>
              <div className="flex gap-1.5">
                <span className="flex-1 rounded-xl bg-[#ff9ec4] py-1.5 text-center text-[9.5px] font-extrabold text-white">📅 Daily</span>
                <button type="button" onClick={() => setTab("play")} className="flex-1 cursor-pointer rounded-xl bg-[#1fb89a] py-1.5 text-center text-[9.5px] font-extrabold text-white">🎮 Play &amp; Rewards</button>
              </div>
              <div className="text-[10px] font-extrabold">Early sounds</div>
              <div className="grid grid-cols-4 gap-1.5">
                {articSounds.map(([e, st, bg]) => (
                  <button key={st} type="button" onClick={() => pick(st)} style={{ background: bg }} className="grid cursor-pointer place-items-center gap-0.5 rounded-xl py-1.5 text-[9.5px] font-extrabold active:scale-95">
                    <Emoji e={e} size={18} />{st}
                  </button>
                ))}
              </div>
              <div className="text-[10px] font-extrabold">Later sounds</div>
              <div className="grid grid-cols-4 gap-1.5">
                {articLater.map(([e, st]) => (
                  <button key={st} type="button" onClick={() => pick(st)} className="grid cursor-pointer place-items-center gap-0.5 rounded-xl bg-[#e7f0ff] py-1.5 text-[9.5px] font-extrabold active:scale-95">
                    <Emoji e={e} size={18} />{st}
                  </button>
                ))}
              </div>
            </>
          )}

          {tab === "practice" && (
            <>
              <button type="button" onClick={() => setTab("sounds")} className="cursor-pointer self-start text-[9.5px] font-bold text-[#2f7bff]">‹ All sounds</button>
              <div className="flex items-center justify-between"><span className="font-head text-[15px] font-bold">{sound} sound</span><span className="rounded-full bg-[#ffe3e0] px-2 py-0.5 text-[8.5px] font-bold text-[#c2410c]">Word 1 of 6</span></div>
              <div className="flex flex-wrap gap-1">
                {articSteps.map((st, i) => <span key={st} className={cx("rounded-full px-1.5 py-0.5 text-[8.5px] font-bold", i < 3 ? "bg-[#ebe7ff] text-[#5b3fd1]" : "bg-white text-[#6e7191]")}>{st}{i < 3 ? " ✓" : ""}</span>)}
              </div>
              <div className="flex gap-1">
                {["Start", "Middle", "End"].map((p, i) => (
                  <button key={p} type="button" onClick={() => setPlace(i)} className={cx("flex-1 cursor-pointer rounded-lg py-1 text-[9px] font-extrabold", place === i ? "bg-[#f5c542]" : "bg-[#ebe7ff]")}>{p}</button>
                ))}
              </div>
              <div className="rounded-2xl border border-[#cfe0f7] bg-[#dcebfb] py-2 text-center">
                <span className="inline-block rounded-full bg-[#232546] px-2 py-0.5 text-[7.5px] font-bold tracking-wider text-white">{["START", "MIDDLE", "END"][place]} OF WORD</span>
                <div className="mt-0.5"><Emoji e="☀️" size={38} /></div>
                <div className="font-head text-[20px] leading-none font-bold"><span className="text-[#ff6b57]">s</span>un</div>
                <div className="text-[9px] italic text-[#6e7191]">&ldquo;The sun shines.&rdquo;</div>
              </div>
              <div className="rounded-xl bg-[#fff0c4] p-2">
                <div className="mb-1 text-[9.5px] font-extrabold">👄 Watch the mouth</div>
                <div className="flex flex-wrap gap-1 text-[8.5px] font-bold">
                  <span className="rounded-full bg-white px-1.5 py-0.5">1. Teeth close together</span>
                  <span className="rounded-full bg-white px-1.5 py-0.5">Voice OFF</span>
                  <span className="rounded-full bg-white px-1.5 py-0.5">Air goes out the mouth</span>
                </div>
              </div>
              <div aria-live="polite" className="min-h-[12px] text-center text-[9px] font-bold text-[#0d8f6f]">{heard ? "Lovely try! ⭐ +10 XP" : ""}</div>
              <div className="grid grid-cols-2 gap-1.5">
                <span className="rounded-xl bg-[#2f7bff] py-1.5 text-center text-[9.5px] font-extrabold text-white">🔊 Listen</span>
                <span className="rounded-xl border-2 border-[#f5c542] bg-white py-1.5 text-center text-[9.5px] font-extrabold">👀 Watch mouth</span>
              </div>
              <button type="button" onClick={() => setHeard(true)} className="cursor-pointer rounded-xl bg-[#ff6b57] py-1.5 text-[10px] font-extrabold text-white active:scale-95">🎤 My Turn: Say it!</button>
            </>
          )}

          {tab === "play" && (
            <>
              <div className="font-head text-[14px] font-bold">Play &amp; Rewards</div>
              <div className="flex items-center justify-around rounded-2xl bg-[#fdeeb4] py-2.5 text-center">
                <span className="grid size-10 place-items-center rounded-xl bg-white text-[20px] shadow-2xs">💬</span>
                <span><span className="block text-[11px] font-extrabold">Maya</span><span className="text-[9px] font-bold">⭐ 59 · ✨ 320 XP</span><span className="block text-[8px] text-[#6e7191]">XP is never spent or lost</span></span>
              </div>
              <div className="text-[10.5px] font-extrabold">Adventure map 🗺️</div>
              <div className="text-[8.5px] font-semibold text-[#6e7191]">Master words to open new worlds. Tap a world to start its quest.</div>
              <div className="relative h-[150px] rounded-2xl bg-[linear-gradient(180deg,#e7f6ee,#fff6cf)]">
                {[["🌻", "10%", "8%", "Sunny Meadow", "2 / 5 stops", "#d4f6e7"], ["🌈", "55%", "42%", "Rainbow River", "0 / 5 stops", "#ebe7ff"], ["🔒", "12%", "72%", "Locked", "", "#fff"]].map(([e, l, t, n, sub, bg]) => (
                  <span key={n} style={{ left: l, top: t }} className="absolute text-center">
                    <span style={{ background: bg }} className="mx-auto grid size-9 place-items-center rounded-full border-2 border-[#8d7cf0] shadow-2xs"><Emoji e={e} size={18} /></span>
                    <span className="block text-[8.5px] font-extrabold">{n}</span><span className="block text-[7.5px] text-[#6e7191]">{sub}</span>
                  </span>
                ))}
              </div>
              <div className="flex justify-center gap-1.5"><Emoji e="🌟" size={18} /><Emoji e="🦄" size={18} /><Emoji e="🚀" size={18} /><Emoji e="🌈" size={18} /><span className="self-center text-[9px] font-bold text-[#6e7191]">stickers</span></div>
            </>
          )}

          {tab === "talk" && (
            <>
              <div className="font-head text-[14px] font-bold">Angel Talk 💬</div>
              <div className="text-[8.5px] font-semibold text-[#6e7191]">Tap pictures to build a sentence, then tap the speaker.</div>
              <div className="flex min-h-[44px] items-center gap-1 rounded-xl border-2 border-[#8d7cf0] bg-white p-1.5">
                <span className="flex flex-1 flex-wrap gap-1">
                  {words.length === 0 && <span className="text-[9px] font-semibold text-[#9aa0c0]">Tap a picture…</span>}
                  {words.map((w, i) => <span key={i} className="rounded-full bg-[#fff0c4] px-2 py-0.5 text-[10px] font-bold">{w}</span>)}
                </span>
                <button type="button" aria-label="Clear" onClick={() => { setWords([]); setSpoken(false); }} className="grid size-6 cursor-pointer place-items-center rounded-full bg-[#ffe0e0] text-[10px]">✕</button>
                <button type="button" onClick={() => words.length && setSpoken(true)} className="cursor-pointer rounded-full bg-[#5b4fe0] px-2.5 py-1.5 text-[9.5px] font-extrabold text-white">🔊 Speak</button>
              </div>
              <div aria-live="polite" className="min-h-[11px] text-[8.5px] font-bold text-[#5b3fd1]">{spoken ? `🔊 “${words.join(" ")}.”` : ""}</div>
              <div className="flex gap-1 text-[8.5px] font-bold"><span className="rounded-full bg-[#5b4fe0] px-2 py-0.5 text-white">⭐ Core</span><span className="rounded-full bg-[#d9f7f2] px-2 py-0.5">Actions</span><span className="rounded-full bg-[#ffe0ec] px-2 py-0.5">Feelings</span><span className="rounded-full bg-[#ffe3e0] px-2 py-0.5">Food</span></div>
              <div className="grid grid-cols-4 gap-1.5">
                {talkTiles.map(([e, w]) => (
                  <button key={w} type="button" onClick={() => { if (words.length < 6) { setWords((x) => [...x, w]); setSpoken(false); } }} className="grid cursor-pointer place-items-center gap-0.5 rounded-xl bg-[#ece8ff] py-1.5 text-[8.5px] font-bold active:scale-95">
                    <Emoji e={e} size={18} />{w}
                  </button>
                ))}
              </div>
            </>
          )}

          {tab === "parents" && (
            <>
              <div className="flex items-center justify-between"><span className="font-head text-[14px] font-bold">Parents</span><span className="rounded-full bg-[#ebe7ff] px-2 py-0.5 text-[8.5px] font-bold text-[#5b3fd1]">🔒 PIN</span></div>
              <div className="rounded-xl bg-white p-2 shadow-2xs">
                <div className="mb-1 text-[9.5px] font-extrabold">Accuracy · last 14 days</div>
                <div className="flex h-[52px] items-end gap-[3px]">
                  {[40, 52, 48, 60, 55, 66, 62, 70, 68, 74, 72, 80, 78, 86].map((h, i) => <span key={i} style={{ height: `${h * 0.6}%` }} className="flex-1 rounded-t bg-[#3ccf9a]" />)}
                </div>
              </div>
              <div className="rounded-xl bg-white p-2 shadow-2xs">
                <div className="mb-1 text-[9.5px] font-extrabold">Mastery per sound</div>
                {[["/p/", 92, "Secure"], ["/s/", 64, "Improving"], ["/r/", 18, "New"]].map(([st, v, l]) => (
                  <div key={st} className="mb-1 flex items-center gap-1.5 text-[8.5px] font-bold"><span className="w-6">{st}</span><span className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10"><span style={{ width: `${v}%` }} className="block h-full rounded-full bg-[#5b4fe0]" /></span><span className="w-12 text-end text-[#6e7191]">{l}</span></div>
                ))}
              </div>
              <div className="rounded-xl bg-[#fff0c4] px-2 py-1.5 text-[9px] font-bold">🔇 2 tries where no sound was heard</div>
              <div className="grid grid-cols-2 gap-1.5 text-center text-[9px] font-extrabold">
                <span className="rounded-xl bg-[#2f7bff] py-1.5 text-white">📄 PDF report</span>
                <span className="rounded-xl bg-white py-1.5 shadow-2xs">➕ Custom words</span>
              </div>
            </>
          )}
        </div>

        <div role="tablist" aria-label="Angel Artic sections" className="mx-2 mb-3 mt-1.5 flex shrink-0 justify-between rounded-2xl bg-white px-1 py-1 shadow-2xs">
          {articTabs.map(([k, label, e]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cx("flex cursor-pointer flex-col items-center rounded-xl px-2 py-0.5 text-[7.5px] font-bold", tab === k ? "bg-[#ffe3de] text-[#c2410c]" : "text-[#6e7191]")}>
              <Emoji e={e} size={13} />{label}
            </button>
          ))}
        </div>
      </div>
    </Phone>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Spell Pals Phone (home screen, and the Spell the Word game)
   ─────────────────────────────────────────────────────────────────────────── */

type SpellTab = "home" | "games" | "stories" | "rewards";
const spellTabs: [SpellTab, string, string][] = [["home", "Home", "🏠"], ["games", "Games", "🎮"], ["stories", "Stories", "📖"], ["rewards", "Rewards", "🏆"]];
const spellGames: [string, string, string][] = [
  ["🔤", "Spell the Word", "#fff0c4"], ["🖼️", "Match Picture", "#d9f7f2"],
  ["🎵", "Rhyme Time", "#ebe7ff"], ["🧠", "Memory Match", "#ffe0ec"],
  ["🔡", "Pick the Letter", "#ffe9d6"], ["🔊", "Sound Out", "#dff1ff"],
];
const spellTray = ["L", "K", "S", "T", "N", "A", "M", "I"];

export function SpellPalsPhone({ className, alternate = false }: { className?: string; alternate?: boolean }) {
  const word = "SNAIL";
  const [tab, setTab] = useState<SpellTab>(alternate ? "games" : "home");
  const [placed, setPlaced] = useState<string[]>([]);
  const [used, setUsed] = useState<number[]>([]);
  const [oops, setOops] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [stars, setStars] = useState(12);
  const done = placed.length === word.length;

  const tap = (i: number) => {
    if (used.includes(i) || done) return;
    if (spellTray[i] === word[placed.length]) {
      const next = [...placed, spellTray[i]];
      setPlaced(next);
      setUsed((u) => [...u, i]);
      setOops(false);
      if (next.length === word.length) setStars((n) => n + 3);
    } else setOops(true);
  };
  const reset = () => { setPlaced([]); setUsed([]); setOops(false); };
  const chip = "rounded-full bg-white px-2 py-1 text-[9px] font-bold shadow-2xs";

  return (
    <Phone className={className} label="Spell Pals spelling and reading">
      <div className="flex min-h-0 flex-1 flex-col bg-[linear-gradient(180deg,#cfe9ff,#f6efff)]">
        <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-3 pt-1.5">
          {tab === "home" && (
            <>
              <div className="flex items-center justify-between">
                <span className={chip}><Emoji e="🐰" size={11} /> Hi, Mia! <span className="text-[#ff9a1f]">★ {stars} stickers</span></span>
                <button type="button" onClick={() => setTab("rewards")} className="cursor-pointer rounded-full bg-[#fde9a8] px-2 py-1 text-[9px] font-bold">🗺️ Map</button>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="font-head text-[24px] leading-none font-bold text-[#232a6b]">Spell <span className="text-[#ff6b57]">Pals</span></span>
                <Emoji e="🦁" size={24} /><Emoji e="🐰" size={24} />
              </div>
              <div className="rounded-xl bg-white/85 p-2 shadow-2xs">
                <div className="mb-1 flex justify-between text-[9px] font-bold"><span>Today&apos;s goal</span><span className="text-[#3d7bf0]">3 / 5 words</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-black/10"><div className="h-full w-3/5 rounded-full bg-[#3d7bf0]" /></div>
                <div className="mt-1 flex gap-1 text-[8.5px] font-bold text-[#6e7191]"><span>🔥 4-day streak</span><span>· Level 2 · Sprout</span></div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#fff0c4] px-2.5 py-1.5">
                <span><span className="block text-[7.5px] font-bold tracking-wider text-[#a2681a]">WORD OF THE DAY</span><span className="font-head text-[15px] font-bold tracking-widest">elephant</span></span>
                <span className="rounded-full bg-white px-2 py-1 text-[9px] font-bold">🔊 Hear it</span>
              </div>
              <button type="button" onClick={() => setTab("games")} className="cursor-pointer rounded-xl bg-[#3d7bf0] py-2 text-[10px] font-extrabold text-white active:scale-95">▶ Continue · Spell the Word</button>
              <div className="grid grid-cols-3 gap-1.5">
                {spellGames.map(([e, t, bg]) => (
                  <button key={t} type="button" onClick={() => setTab("games")} style={{ background: bg }} className="grid cursor-pointer place-items-center gap-0.5 rounded-xl px-1 py-2 text-center text-[8.5px] leading-tight font-extrabold active:scale-95">
                    <Emoji e={e} size={18} />{t}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setTab("stories")} className="flex cursor-pointer items-center gap-2 rounded-xl bg-white/90 p-2 text-left shadow-2xs">
                <span className="grid size-8 place-items-center rounded-lg bg-[#d9f7f2]"><Emoji e="🐰" size={20} /></span>
                <span className="leading-tight"><span className="block text-[10px] font-extrabold">Benny&apos;s Big Day</span><span className="text-[8.5px] font-bold text-[#6e7191]">Read-aloud story · Page 2 of 5</span></span>
                <span className="ms-auto text-[9px] font-bold text-[#3d7bf0]">Read ›</span>
              </button>
            </>
          )}

          {tab === "games" && (
            <>
              <div className="flex items-center justify-between">
                <span className={chip}><Emoji e="🦁" size={11} /> Level 2 · Sprout</span>
                <span className="rounded-full bg-[#fde9a8] px-2 py-1 text-[9px] font-bold">⭐ {stars}</span>
              </div>
              <div className="font-head text-[13px] font-bold text-[#232a6b]">Spell the Word</div>
              <div className="grid place-items-center rounded-2xl bg-white py-3 text-center shadow-2xs">
                <Emoji e="🐌" size={52} />
                <div className="mt-1 text-[8.5px] font-bold text-[#6e7191]">Tap the letters in order · 🔊 Hear it</div>
              </div>
              <div className="flex justify-center gap-1">
                {word.split("").map((_, i) => (
                  <span key={i} className={cx("grid size-[30px] place-items-center rounded-lg border-2 font-head text-[16px] font-bold", placed[i] ? "border-[#3ccf9a] bg-[#d9f7f2]" : "border-dashed border-[#a99cf0] bg-white/60")}>{placed[i] ?? ""}</span>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-1.5 px-1">
                {spellTray.map((c, i) => (
                  <button key={i} type="button" onClick={() => tap(i)} disabled={used.includes(i)} className={cx("grid h-8 cursor-pointer place-items-center rounded-lg font-head text-[16px] font-bold text-white active:scale-95", ["bg-[#3d7bf0]", "bg-[#ff6b57]", "bg-[#f5b928]", "bg-[#2fb77e]"][i % 4], used.includes(i) && "opacity-25")}>{c}</button>
                ))}
              </div>
              <div aria-live="polite" className="rounded-xl bg-[#fff0c4] px-2 py-1.5 text-center text-[9px] font-bold text-[#7a5200]">
                {done ? "⭐⭐⭐ Great spelling! Next word coming up" : oops ? "Try again! Hint: it starts with S. No timer, no penalty." : "💡 Hint: it starts with S and ends with L."}
              </div>
              {done ? (
                <button type="button" onClick={reset} className="cursor-pointer rounded-xl bg-[#3d7bf0] py-1.5 text-[10px] font-extrabold text-white">Play again</button>
              ) : (
                <div className="flex justify-center gap-1">{[0, 1, 2, 3, 4].map((i) => <span key={i} className={cx("h-1.5 w-6 rounded-full", i < 3 ? "bg-[#5b3fd1]" : "bg-black/10")} />)}</div>
              )}
            </>
          )}

          {tab === "stories" && (
            <>
              <div className="flex items-center justify-between">
                <span className={chip}>📖 Benny&apos;s Big Day · 2 of 5</span>
                <span className="rounded-full bg-[#fde9a8] px-2 py-1 text-[9px] font-bold">🔊 Read to me</span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-2xl bg-[#d9f7f2] py-3"><Emoji e="🐰" size={44} /><Emoji e="🥕" size={40} /></div>
              <div className="rounded-xl bg-white p-2.5 text-center text-[11.5px] leading-snug font-bold shadow-2xs">
                Benny the <mark className="rounded bg-[#fde9a8] px-0.5">bunny</mark> hops to the garden and finds a big <span className="text-[#ff6b57]">carrot</span>.
                <div className="mt-1 text-[8px] font-semibold text-[#6e7191]">Tap any word to hear it</div>
              </div>
              <div className="rounded-xl bg-[#ece8ff] p-2">
                <div className="mb-1.5 text-[9.5px] font-extrabold">❓ What does Benny find?</div>
                <div className="flex justify-center gap-2">
                  {[["🥕", "carrot"], ["🍎", "apple"], ["🐟", "fish"]].map(([e, k]) => (
                    <button key={k} type="button" onClick={() => setAnswer(k)} className={cx("grid size-10 cursor-pointer place-items-center rounded-xl bg-white", answer === k && (k === "carrot" ? "ring-2 ring-[#3ccf9a]" : "ring-2 ring-[#ff9a8f]"))}><Emoji e={e} size={22} /></button>
                  ))}
                </div>
              </div>
              <div aria-live="polite" className="text-center text-[9.5px] font-bold text-[#7a5200]">{answer === null ? "Pick the picture that matches the story." : answer === "carrot" ? "Yes! ⭐⭐⭐ Well read!" : "Nice try! Look at the story again. 💛"}</div>
            </>
          )}

          {tab === "rewards" && (
            <>
              <div className="flex items-center justify-between">
                <span className={chip}>🗺️ Adventure Map · Level 1</span>
                <span className="rounded-full bg-[#fde9a8] px-2 py-1 text-[9px] font-bold">⭐ {stars}</span>
              </div>
              <div className="rounded-xl bg-white/85 p-2 shadow-2xs">
                <div className="mb-1 text-[9px] font-bold">World 1 · Seedling Valley</div>
                <div className="h-1.5 overflow-hidden rounded-full bg-black/10"><div className="h-full w-[55%] rounded-full bg-[#2fb77e]" /></div>
              </div>
              <div className="relative h-[170px] rounded-2xl bg-[linear-gradient(180deg,#d9f7f2,#fff6cf)]">
                {[["🐰", "18%", "78%", "#d4f6e7"], ["🦆", "70%", "66%", "#d4f6e7"], ["🦊", "30%", "42%", "#ffe3a3"], ["🔒", "66%", "28%", "#fff"], ["🏆", "36%", "6%", "#ff9a8f"]].map(([e, l, t, bg]) => (
                  <span key={t} style={{ left: l, top: t, background: bg }} className="absolute grid size-8 place-items-center rounded-full shadow-2xs"><Emoji e={e} size={16} /></span>
                ))}
              </div>
              <div className="rounded-xl bg-white/90 px-2 py-1.5 text-[9px] font-bold shadow-2xs">Next: Sunny Apple Orchard with Rosie Fox 🍎</div>
              <div className="flex justify-center gap-1.5 text-[18px]"><Emoji e="🌟" size={18} /><Emoji e="🦄" size={18} /><Emoji e="🚀" size={18} /><Emoji e="🌈" size={18} /><span className="text-[9px] font-bold text-[#6e7191] self-center">+ {stars} stickers</span></div>
            </>
          )}
        </div>

        <div role="tablist" aria-label="Spell Pals sections" className="mx-2 mb-3 mt-1.5 flex shrink-0 justify-between rounded-2xl bg-white px-1.5 py-1 shadow-2xs">
          {spellTabs.map(([k, label, e]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cx("flex cursor-pointer flex-col items-center rounded-xl px-2.5 py-0.5 text-[8px] font-bold", tab === k ? "bg-[#e7e5ff] text-[#5b3fd1]" : "text-[#6e7191]")}>
              <Emoji e={e} size={13} />{label}
            </button>
          ))}
        </div>
      </div>
    </Phone>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Kids Learning App: real screenshots shown inside the phone frame
   ─────────────────────────────────────────────────────────────────────────── */

export function ScreenshotPhone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <Phone className={className} label={alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={780} height={1560} loading="eager" decoding="async" draggable={false} className="min-h-0 w-full flex-1 object-cover object-top" />
    </Phone>
  );
}

export function KidsLearningPhone({ className, alternate = false }: { className?: string; alternate?: boolean }) {
  return alternate
    ? <ScreenshotPhone className={className} src="/kids-learning/games.jpg" alt="Kids Learning App games screen: choose a subject and a game" />
    : <ScreenshotPhone className={className} src="/kids-learning/home.jpg" alt="Kids Learning App home screen with Daily Mission and the English, Maths and Science islands" />;
}

export const phones = {
  "angel-talk": AngelTalkPhone,
  "angel-artic": AngelArticPhone,
  "spell-pals": SpellPalsPhone,
  "kids-learning": KidsLearningPhone,
  bloomlearn: BloomLearnPhone,
  "bloom-focus": BloomFocusPhone,
  "nexia-bridge": NexiaBridgePhone,
} as const;
