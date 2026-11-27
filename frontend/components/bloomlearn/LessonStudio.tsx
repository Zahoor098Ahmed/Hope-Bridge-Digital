"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Captions, CaptionsOff, Check, Maximize, Minimize, Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX, X } from "lucide-react";
import {
  buildTimeline,
  formatTime,
  lessons,
  sceneStarts,
  segmentAt,
  subjects,
  type Lang,
  type Lesson,
  type Segment,
  type Subject,
} from "@/lib/bloomlearn-lessons";
import { cx } from "@/components/ui";
import { SceneView } from "./SceneView";
import { Emoji } from "@/components/Emoji";

const ui = {
  stages: { en: "Lesson stages", ar: "مراحل الدرس" },
  stageOf: { en: (a: number, b: number) => `Stage ${a} of ${b}`, ar: (a: number, b: number) => `المرحلة ${a} من ${b}` },
  keyWords: { en: "Key words", ar: "الكلمات المهمة" },
  check: { en: "Check your understanding", ar: "تحقّق من فهمك" },
  correct: { en: "Well done! That's right.", ar: "أحسنت! إجابة صحيحة." },
  tryAgain: { en: "Not quite. Try again!", ar: "ليست صحيحة. حاول مرة أخرى!" },
  replay: { en: "Watch again", ar: "شاهد مرة أخرى" },
  next: { en: "Next lesson", ar: "الدرس التالي" },
  stagesCount: { en: "stages", ar: "مراحل" },
  ch: { en: "Ch", ar: "الفصل" },
  intro: { en: "Introduction", ar: "المقدّمة" },
  upNext: { en: "Up next", ar: "التالي" },
};

const cameras = ["cam-in", "cam-left", "cam-right"];
const speeds = [1, 1.25, 0.75];

/** Speaks one sentence. Returns false when no suitable voice exists (captions still play). */
function say(text: string, lang: Lang, speed: number, onEnd: () => void): boolean {
  const syn = typeof window !== "undefined" ? window.speechSynthesis : undefined;
  if (!syn) return false;
  syn.cancel();
  const voice = syn.getVoices().find((v) => v.lang.toLowerCase().startsWith(lang));
  if (lang === "ar" && !voice) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "ar" ? "ar-SA" : "en-US";
  if (voice) u.voice = voice;
  const calm = document.documentElement.dataset.calm === "true";
  u.rate = (calm ? 0.82 : 0.95) * speed;
  u.pitch = 1.05;
  u.onend = onEnd;
  u.onerror = onEnd;
  syn.speak(u);
  return true;
}

/* The stages panel sits outside the player, so the two talk through this small bus. */
type Tick = { lessonId: string; t: number; scene: number; line: number; starts: number[]; duration: number };
const bus = new EventTarget();

/* ───────────────────────────── Title card (also the "thumbnail") ───────────────────────────── */

function TitleCard({ lesson, lang }: { lesson: Lesson; lang: Lang }) {
  const subject = subjects.find((s) => s.id === lesson.subject)!;
  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="absolute inset-0 grid place-items-center overflow-hidden bg-[radial-gradient(120%_100%_at_30%_10%,#2bbd8f_0%,#12a37b_38%,#0b6b51_100%)] text-white"
    >
      <Emoji e={lesson.thumb} size="34cqw" className="absolute -top-[10%] -right-[6%] animate-glow opacity-20" />
      <div className="relative px-[6%] text-center">
        <div className="mb-[1.6cqw] inline-flex items-center gap-[1cqw] rounded-full bg-white/15 px-[2cqw] py-[0.7cqw] text-[max(10px,1.7cqw)] font-semibold backdrop-blur">
          {subject.emoji} {subject.label[lang]} · {lesson.grade[lang]} · {ui.ch[lang]} {lesson.chapter.n}
        </div>
        <Emoji e={lesson.thumb} size="13cqw" className="animate-pop drop-shadow-[0_1cqw_1.4cqw_rgb(0_0_0/0.3)]" />
        <h3 className="mt-[1.6cqw] font-display text-[max(18px,5.2cqw)] leading-tight font-medium">{lesson.title[lang]}</h3>
        <p className="mt-[0.8cqw] text-[max(11px,1.9cqw)] text-white/75">{lesson.chapter[lang]}</p>
      </div>
      <span className="absolute top-[5%] left-[3%] text-[max(9px,1.5cqw)] font-semibold tracking-[0.14em] text-white/70 uppercase">BloomLearn</span>
    </div>
  );
}

/* ───────────────────────────── Player ───────────────────────────── */

function LessonPlayer({ lesson, lang, onNext, nextLesson }: { lesson: Lesson; lang: Lang; onNext: () => void; nextLesson: Lesson }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [voice, setVoice] = useState(true);
  const [cc, setCc] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [picked, setPicked] = useState<number | null>(null);
  const [fs, setFs] = useState(false);
  const [controls, setControls] = useState(true);
  const [hover, setHover] = useState<{ x: number; t: number } | null>(null);
  const [seekNonce, setSeekNonce] = useState(0);
  const [prevScene, setPrevScene] = useState<number | null>(null);

  const real = !!lesson.videoSrc;
  const timeline = useMemo(() => buildTimeline(lesson, lang), [lesson, lang]);
  const { segments, duration } = timeline;
  const starts = useMemo(() => sceneStarts(segments, lesson.scenes.length), [segments, lesson.scenes.length]);
  const segIdx = segmentAt(segments, t);
  const seg: Segment = segments[segIdx];
  const inIntro = seg.kind === "intro";
  const sceneIdx = seg.kind === "line" ? seg.scene : 0;
  const line = seg.kind === "line" ? seg.line : -1;
  const scene = lesson.scenes[sceneIdx];
  const sceneEnd = starts[sceneIdx + 1] ?? duration;

  // Refs read inside the animation loop.
  const tl = useRef(timeline);
  tl.current = timeline;
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const speaking = useRef(false);
  const held = useRef<number | null>(null);
  const token = useRef(0);
  const stopSpeech = () => {
    token.current++;
    speaking.current = false;
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
  };

  // Changing language re-times the lesson: stay on the same sentence.
  // (segRef holds the sentence from before the change; it is updated by the effect below this one.)
  const segRef = useRef(0);
  useEffect(() => {
    const s = segments[Math.min(segRef.current, segments.length - 1)];
    setT(s.start);
    setSeekNonce((n) => n + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
  useEffect(() => {
    segRef.current = segIdx;
  }, [segIdx]);

  // The clock. Narration can stretch a sentence: the clock waits at its end until the voice finishes.
  useEffect(() => {
    if (!playing || real) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = (Math.min(100, now - last) / 1000) * speedRef.current;
      last = now;
      setT((prev) => {
        const { segments: segs, duration: dur } = tl.current;
        const cur = segs[segmentAt(segs, prev)];
        let next = prev + dt;
        if (speaking.current && next >= cur.end - 0.05) {
          // Wait for the voice, but never more than 4 s (some speech engines never report the end).
          held.current ??= now;
          if (now - held.current < 4000) next = Math.max(prev, cur.end - 0.05);
          else speaking.current = false;
        } else held.current = null;
        if (next >= dur) {
          queueMicrotask(() => {
            setPlaying(false);
            setEnded(true);
          });
          return dur;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, real]);

  // Narrate each sentence as it starts.
  useEffect(() => {
    if (!playing || real || !voice) {
      stopSpeech();
      return;
    }
    const text = seg.kind === "intro" ? lesson.title[lang] : lesson.scenes[seg.scene].lines[seg.line][lang];
    const my = ++token.current;
    speaking.current = say(text, lang, speed, () => {
      if (token.current === my) speaking.current = false;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segIdx, playing, voice, lang, seekNonce]);

  useEffect(() => () => stopSpeech(), []);

  // Cross-fade: keep the previous stage underneath for a moment.
  const shownScene = useRef(sceneIdx);
  useEffect(() => {
    if (shownScene.current === sceneIdx) return;
    setPrevScene(shownScene.current);
    shownScene.current = sceneIdx;
    const id = setTimeout(() => setPrevScene(null), 950);
    return () => clearTimeout(id);
  }, [sceneIdx]);

  // Controls hide while playing, like a video player, and come back on any movement.
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wake = useCallback(() => {
    setControls(true);
    clearTimeout(idle.current);
    idle.current = setTimeout(() => setControls(false), 2600);
  }, []);
  useEffect(() => {
    if (!playing) {
      clearTimeout(idle.current);
      setControls(true);
    } else wake();
  }, [playing, wake]);

  useEffect(() => {
    const onFs = () => setFs(document.fullscreenElement === wrapRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // Publish progress for the stages panel, and accept seeks from it.
  useEffect(() => {
    const detail: Tick = { lessonId: lesson.id, t, scene: inIntro ? -1 : sceneIdx, line, starts, duration };
    bus.dispatchEvent(new CustomEvent("tick", { detail }));
  }, [t, lesson.id, inIntro, sceneIdx, line, starts, duration]);

  const seek = useCallback((sec: number) => {
    stopSpeech();
    setEnded(false);
    setPicked(null);
    setT(Math.max(0, sec));
    setSeekNonce((n) => n + 1);
    if (videoRef.current) videoRef.current.currentTime = sec;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const onSeek = (e: Event) => seek((e as CustomEvent<number>).detail);
    bus.addEventListener("seek", onSeek);
    return () => bus.removeEventListener("seek", onSeek);
  }, [seek]);

  const play = () => {
    if (ended) seek(0);
    setPlaying(true);
    videoRef.current?.play();
  };
  const pause = () => {
    setPlaying(false);
    videoRef.current?.pause();
  };
  const toggle = () => (playing ? pause() : play());
  const nextStage = () => {
    const n = starts.find((s) => s > t + 0.1);
    if (n !== undefined) seek(n);
  };
  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrapRef.current?.requestFullscreen?.();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key.toLowerCase();
    const map: Record<string, () => void> = {
      " ": toggle,
      k: toggle,
      arrowright: () => seek(Math.min(duration, t + 5)),
      arrowleft: () => seek(t - 5),
      f: toggleFs,
      c: () => setCc((c) => !c),
      m: () => setVoice((v) => !v),
      n: nextStage,
    };
    if (map[k]) {
      e.preventDefault();
      map[k]();
      wake();
    }
  };

  // Slow camera move across the whole stage; a negative delay starts it mid-way after a seek.
  const camera = (i: number, from: number): CSSProperties => ({
    animation: `${cameras[i % cameras.length]} ${Math.max(4, (starts[i + 1] ?? duration) - starts[i])}s linear ${-Math.max(0, from - starts[i])}s both`,
  });

  const caption = seg.kind === "line" ? lesson.scenes[seg.scene].lines[seg.line][lang] : null;
  const showControls = controls || !playing;
  const progress = Math.min(100, (t / duration) * 100);

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      onKeyDown={onKey}
      onMouseMove={wake}
      aria-label={`${lesson.title.en} video lesson. Space to play or pause.`}
      className={cx(
        "self-start overflow-hidden rounded-[22px] bg-black text-white shadow-lift outline-none focus-visible:ring-4 focus-visible:ring-[#12a37b]/50",
        fs && "flex items-center justify-center rounded-none"
      )}
    >
      {/* Frame */}
      <div
        className={cx("group/frame relative aspect-video w-full overflow-hidden select-none [container-type:inline-size]", !showControls && "cursor-none")}
        style={fs ? { width: "min(100vw, 177.78vh)" } : undefined}
        data-paused={!playing}
      >
        <div
          className="absolute inset-0 [[data-paused=true]_&_*]:[animation-play-state:paused]!"
          onPointerUp={(e) => {
            if (ended) return;
            // On touch screens the first tap only brings the controls back, like a phone video player.
            if (e.pointerType === "touch" && !showControls) return wake();
            toggle();
          }}
        >
          {real ? (
            <video
              ref={videoRef}
              src={lesson.videoSrc}
              playsInline
              className="absolute inset-0 size-full object-cover"
              onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
              onEnded={() => {
                setPlaying(false);
                setEnded(true);
              }}
            />
          ) : (
            <>
              {prevScene !== null && prevScene !== sceneIdx && (
                <SceneView key={`prev-${prevScene}`} scene={lesson.scenes[prevScene]} lang={lang} camera={{ transform: "scale(1.08)" }} />
              )}
              <SceneView
                key={`${lesson.id}-${sceneIdx}-${seekNonce}`}
                scene={scene}
                line={line}
                lang={lang}
                camera={camera(sceneIdx, t)}
                className="animate-scene-in"
              />
              {inIntro && <TitleCard lesson={lesson} lang={lang} />}
            </>
          )}
        </div>

        {/* Stage name, top-left, like a video chapter title */}
        {!inIntro && (
          <div
            className={cx(
              "pointer-events-none absolute top-[3.5%] left-[2.5%] flex items-center gap-[0.8cqw] rounded-full bg-black/50 px-[1.5cqw] py-[0.6cqw] text-[max(10px,1.5cqw)] font-semibold backdrop-blur transition-opacity duration-500",
              showControls ? "opacity-100" : "opacity-0"
            )}
          >
            <span className="size-[max(6px,0.8cqw)] rounded-full bg-[#34d399]" />
            {ui.stageOf[lang](sceneIdx + 1, lesson.scenes.length)} · {scene.title[lang]}
          </div>
        )}

        {/* Captions (YouTube style), raised while the controls are showing */}
        {cc && caption && !ended && (
          <div
            className={cx(
              "pointer-events-none absolute inset-x-[5%] flex justify-center transition-[bottom] duration-300",
              showControls ? "bottom-[max(64px,17%)]" : "bottom-[6%]"
            )}
          >
            <p
              key={caption}
              dir={lang === "ar" ? "rtl" : "ltr"}
              className="animate-scene-in rounded-[0.6cqw] bg-black/75 px-[1.4cqw] py-[0.5cqw] text-center text-[max(13px,2.4cqw)] leading-snug font-medium [box-decoration-break:clone]"
            >
              {caption}
            </p>
          </div>
        )}

        {/* Big play button before the lesson starts / while paused */}
        {!playing && !ended && (
          <button
            type="button"
            onClick={play}
            aria-label="Play lesson"
            className="absolute top-1/2 left-1/2 grid size-[max(56px,10cqw)] -translate-1/2 cursor-pointer place-items-center rounded-full bg-white/95 text-[#12a37b] shadow-float transition hover:scale-105"
          >
            <Play className="ml-[6%] size-[45%]" fill="currentColor" />
          </button>
        )}

        {/* Bottom controls overlay */}
        <div
          className={cx(
            "absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/35 to-transparent px-3 pt-10 pb-2 transition-opacity duration-300 sm:px-4",
            showControls ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        >
          {/* Chapter-marked progress bar */}
          <div
            className="group/bar relative flex h-4 cursor-pointer items-center"
            onMouseLeave={() => setHover(null)}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - r.left;
              setHover({ x: Math.min(Math.max(x, 70), r.width - 70), t: (x / r.width) * duration });
            }}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              seek(((e.clientX - r.left) / r.width) * duration);
            }}
            role="slider"
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(t)}
          >
            {/* One segment for the title card, then one per stage; the gaps are the chapter markers. */}
            {[0, ...starts].map((from, i, all) => {
              const to = all[i + 1] ?? duration;
              const fill = Math.max(0, Math.min(1, (t - from) / (to - from)));
              return (
                <span key={i} className="relative mr-[3px] h-[4px] overflow-hidden rounded-full bg-white/30 transition-[height] group-hover/bar:h-[7px]" style={{ flex: to - from }}>
                  <span className="absolute inset-y-0 left-0 bg-[#34d399]" style={{ width: `${fill * 100}%` }} />
                </span>
              );
            })}
            <span
              className="pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#34d399] transition group-hover/bar:scale-100"
              style={{ left: `${progress}%` }}
            />
            {hover && (
              <span
                className="pointer-events-none absolute bottom-6 -translate-x-1/2 rounded-md bg-black/85 px-2 py-1 text-[11px] font-semibold whitespace-nowrap"
                style={{ left: Math.max(40, hover.x) }}
              >
                {formatTime(hover.t)} ·{" "}
                {(() => {
                  const s = segments[segmentAt(segments, hover.t)];
                  return s.kind === "line" ? lesson.scenes[s.scene].title[lang] : ui.intro[lang];
                })()}
              </span>
            )}
          </div>

          <div className="mt-1 flex items-center gap-0.5 sm:gap-1">
            <button type="button" onClick={toggle} aria-label={playing ? "Pause (k)" : "Play (k)"} className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15">
              {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            </button>
            <button type="button" onClick={nextStage} aria-label="Next stage (n)" className="hidden size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15 min-[380px]:grid">
              <SkipForward size={19} fill="currentColor" />
            </button>
            {!real && (
              <button
                type="button"
                onClick={() => setVoice((v) => !v)}
                aria-label={voice ? "Mute narration (m)" : "Turn narration on (m)"}
                className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15"
              >
                {voice ? <Volume2 size={20} /> : <VolumeX size={20} />}
              </button>
            )}
            <span className="ml-1 shrink-0 font-mono text-[12px] text-white/90 tabular-nums">
              {formatTime(t)} / {formatTime(duration)}
            </span>
            <span className="ml-2 hidden min-w-0 truncate text-[12px] text-white/80 md:inline">
              · {inIntro ? ui.intro[lang] : scene.title[lang]}
            </span>

            <span className="ml-auto" />
            <button
              type="button"
              onClick={() => setCc((c) => !c)}
              aria-label={cc ? "Hide captions (c)" : "Show captions (c)"}
              aria-pressed={cc}
              className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15"
            >
              {cc ? <Captions size={20} /> : <CaptionsOff size={20} className="opacity-70" />}
            </button>
            <button
              type="button"
              onClick={() => setSpeed((s) => speeds[(speeds.indexOf(s) + 1) % speeds.length])}
              aria-label={`Speed ${speed}×`}
              className="h-10 min-w-10 cursor-pointer rounded-full px-2 text-[12px] font-bold hover:bg-white/15"
            >
              {speed}×
            </button>
            <button type="button" onClick={toggleFs} aria-label={fs ? "Exit full screen (f)" : "Full screen (f)"} className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15">
              {fs ? <Minimize size={19} /> : <Maximize size={19} />}
            </button>
          </div>
        </div>

        {/* End screen: question + up next (tablets and up; phones show it below) */}
        {ended && (
          <div dir={lang === "ar" ? "rtl" : "ltr"} className="absolute inset-0 hidden place-items-center bg-[#0d1424]/85 p-[4cqw] backdrop-blur-sm sm:grid">
            <div className="w-full max-w-[80cqw] rounded-[2cqw] bg-white p-[3cqw] text-[#12142b] shadow-float">
              <QuizBody lesson={lesson} lang={lang} picked={picked} setPicked={setPicked} onReplay={play} onNext={onNext} nextLesson={nextLesson} scaled />
            </div>
          </div>
        )}
      </div>

      {ended && (
        <div className="bg-[#0d1424] p-3 sm:hidden">
          <div dir={lang === "ar" ? "rtl" : "ltr"} className="rounded-2xl bg-white p-4 text-[#12142b]">
            <QuizBody lesson={lesson} lang={lang} picked={picked} setPicked={setPicked} onReplay={play} onNext={onNext} nextLesson={nextLesson} />
          </div>
        </div>
      )}
    </div>
  );
}

/** The end-of-lesson question. `scaled` sizes it to the video frame (for the overlay). */
function QuizBody({
  lesson,
  lang,
  picked,
  setPicked,
  onReplay,
  onNext,
  nextLesson,
  scaled,
}: {
  lesson: Lesson;
  lang: Lang;
  picked: number | null;
  setPicked: (i: number) => void;
  onReplay: () => void;
  onNext: () => void;
  nextLesson: Lesson;
  scaled?: boolean;
}) {
  const s = (rem: string, cq: string) => (scaled ? cq : rem);
  return (
    <>
      <p className={cx("mb-1 font-bold tracking-[0.14em] text-[#12a37b] uppercase", s("text-[0.7rem]", "text-[max(10px,1.5cqw)]"))}>{ui.check[lang]}</p>
      <p className={cx("mb-3 leading-snug font-bold", s("text-base", "text-[max(14px,2.6cqw)]"))}>{lesson.quiz.q[lang]}</p>
      <div className={cx("grid gap-2", scaled && "sm:grid-cols-3")}>
        {lesson.quiz.options.map((o, i) => {
          const right = picked === i && i === lesson.quiz.answer;
          const wrong = picked === i && i !== lesson.quiz.answer;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setPicked(i)}
              className={cx(
                "flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-3 font-bold transition",
                s("text-sm", "text-[max(13px,2cqw)]"),
                right ? "border-[#12a37b] bg-[#e3f7ef] text-[#0d6e50]" : wrong ? "border-[#f0784a] bg-[#fff0e8] text-[#b4441b]" : "border-[#e7e1d7] hover:border-[#12a37b]"
              )}
            >
              {right && <Check size={16} strokeWidth={3} />}
              {wrong && <X size={16} strokeWidth={3} />}
              {o[lang]}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p className={cx("mt-3 font-bold", s("text-sm", "text-[max(13px,2cqw)]"), picked === lesson.quiz.answer ? "text-[#0d6e50]" : "text-[#b4441b]")}>
          {picked === lesson.quiz.answer ? `🌟 ${ui.correct[lang]}` : ui.tryAgain[lang]}
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={onReplay} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#e7e1d7] px-4 text-sm font-semibold">
          <RotateCcw size={15} /> {ui.replay[lang]}
        </button>
        <button type="button" onClick={onNext} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#12a37b] px-4 text-sm font-semibold text-white">
          {ui.next[lang]} <SkipForward size={15} />
        </button>
        <span className="ms-auto hidden items-center gap-2 text-xs text-[#6e7191] sm:flex">
          {ui.upNext[lang]}: <Emoji e={nextLesson.thumb} size={20} />
          <b className="text-[#12142b]">{nextLesson.title[lang]}</b>
        </span>
      </div>
    </>
  );
}

/* ───────────────────────────── Stages panel ───────────────────────────── */

function StagesPanel({ lesson, lang }: { lesson: Lesson; lang: Lang }) {
  const [tick, setTick] = useState<Tick | null>(null);
  useEffect(() => {
    setTick(null);
    const on = (e: Event) => {
      const d = (e as CustomEvent<Tick>).detail;
      if (d.lessonId === lesson.id) setTick(d);
    };
    bus.addEventListener("tick", on);
    return () => bus.removeEventListener("tick", on);
  }, [lesson.id]);

  const cur = tick?.scene ?? -1;
  const line = tick?.line ?? -1;
  const starts = tick?.starts ?? [];

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="flex h-full flex-col rounded-[22px] border border-line bg-surface p-4 sm:p-5">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h4 className="text-base">{ui.stages[lang]}</h4>
        <span className="text-xs font-semibold text-muted">{cur >= 0 ? ui.stageOf[lang](cur + 1, lesson.scenes.length) : ui.intro[lang]}</span>
      </div>
      <ol className="grid gap-1.5">
        {lesson.scenes.map((s, i) => {
          const state = i < cur ? "done" : i === cur ? "now" : "next";
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => starts[i] !== undefined && bus.dispatchEvent(new CustomEvent("seek", { detail: starts[i] }))}
                className={cx("flex w-full cursor-pointer items-start gap-3 rounded-2xl px-3 py-2.5 text-start transition", state === "now" ? "bg-accent-soft" : "hover:bg-bg")}
              >
                <span
                  className={cx(
                    "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                    state === "done" && "bg-accent text-white",
                    state === "now" && "bg-accent text-white ring-4 ring-accent/20",
                    state === "next" && "bg-bg-alt text-muted"
                  )}
                >
                  {state === "done" ? <Check size={14} strokeWidth={3} /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className={cx("text-sm font-bold", state === "next" && "text-muted")}>{s.title[lang]}</span>
                    {starts[i] !== undefined && <span className="shrink-0 font-mono text-[0.7rem] text-muted">{formatTime(starts[i])}</span>}
                  </span>
                  {state === "now" ? (
                    // The stage's paragraph, with the sentence being narrated highlighted.
                    <span className="mt-1 block text-[0.85rem] leading-relaxed text-ink-soft">
                      {s.lines.map((l, k) => (
                        <span key={k} className={cx("transition-colors", k === line ? "rounded bg-accent/15 font-semibold text-ink" : k > line && "text-muted")}>
                          {l[lang]}{" "}
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className="mt-0.5 line-clamp-1 text-[0.8rem] text-muted">{s.lines[0][lang]}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-auto border-t border-line pt-3">
        <div className="mb-2 text-[0.7rem] font-bold tracking-[0.14em] text-muted uppercase">{ui.keyWords[lang]}</div>
        <div className="flex min-h-7 flex-wrap gap-1.5">
          {lesson.scenes.slice(0, cur + 1).map((s, i) => (
            <span key={i} className="animate-pop rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-ink">
              {s.title[lang]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────── Studio (picker + player + stages) ───────────────────────────── */

export function LessonStudio() {
  const [subject, setSubject] = useState<Subject>("science");
  const [lessonId, setLessonId] = useState(lessons[0].id);
  const [lang, setLang] = useState<Lang>("en");

  const list = lessons.filter((l) => l.subject === subject);
  const lesson = lessons.find((l) => l.id === lessonId) ?? list[0];
  const nextLesson = lessons[(lessons.indexOf(lesson) + 1) % lessons.length];

  const pickSubject = (s: Subject) => {
    setSubject(s);
    setLessonId(lessons.find((l) => l.subject === s)!.id);
  };
  const next = () => {
    setSubject(nextLesson.subject);
    setLessonId(nextLesson.id);
  };

  return (
    <div className="p-3 sm:p-6 lg:p-8">
      {/* Subjects + language */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto" role="group" aria-label="Subject">
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === subject}
              onClick={() => pickSubject(s.id)}
              className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-2 border-line bg-bg px-2 py-2 text-[0.82rem] font-bold whitespace-nowrap text-ink-soft transition aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-ink sm:gap-2 sm:px-4 sm:text-sm"
            >
              <span aria-hidden="true" className="hidden min-[400px]:inline">
                {s.emoji}
              </span>
              {s.label[lang]}
            </button>
          ))}
        </div>
        <div className="flex rounded-full bg-bg-alt p-1" role="group" aria-label="Language">
          {(["en", "ar"] as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={l === lang}
              onClick={() => setLang(l)}
              className="min-h-9 cursor-pointer rounded-full px-4 text-sm font-bold text-ink-soft aria-pressed:bg-surface aria-pressed:text-ink aria-pressed:shadow-soft"
            >
              {l === "en" ? "English" : "العربية"}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons of the chosen subject */}
      <div className="-mx-3 mb-5 flex snap-x gap-3 overflow-x-auto px-3 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {list.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={l.id === lesson.id}
            onClick={() => setLessonId(l.id)}
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="flex min-w-[250px] shrink-0 snap-start cursor-pointer items-center gap-3 rounded-2xl border-2 border-line bg-surface p-3 text-start transition hover:border-accent/50 aria-pressed:border-accent aria-pressed:bg-accent-soft sm:min-w-0"
          >
            <span className="relative grid h-14 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-[linear-gradient(135deg,#2bbd8f,#0b6b51)] text-2xl" aria-hidden="true">
              <Emoji e={l.thumb} size={34} className="drop-shadow-[0_3px_4px_rgb(0_0_0/0.25)]" />
              <span className="absolute right-1 bottom-1 rounded bg-black/70 px-1 font-mono text-[9px] text-white">{formatTime(buildTimeline(l, lang).duration)}</span>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[0.72rem] font-semibold text-muted">
                {l.grade[lang]} · {ui.ch[lang]} {l.chapter.n}
              </span>
              <span className="block truncate font-bold">{l.title[lang]}</span>
              <span className="block text-[0.75rem] text-muted">
                {l.scenes.length} {ui.stagesCount[lang]}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Player + stages, side by side on wide screens */}
      <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_340px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <LessonPlayer key={lesson.id} lesson={lesson} lang={lang} onNext={next} nextLesson={nextLesson} />
        <StagesPanel lesson={lesson} lang={lang} />
      </div>
      <p className="mt-3 hidden text-center text-xs text-muted sm:block">
        Keyboard: Space play/pause · ← → seek · N next stage · C captions · M narration · F full screen
      </p>
    </div>
  );
}
