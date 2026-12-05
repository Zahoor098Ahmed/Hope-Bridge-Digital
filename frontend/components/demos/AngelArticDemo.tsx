"use client";

import { useState } from "react";
import { Mic, Volume2, Eye, Star } from "lucide-react";
import { demoBoxClass, demoLabelClass } from "@/components/ui";

const sounds: [string, string][] = [
  ["/p/", "pig"], ["/b/", "ball"], ["/m/", "moon"], ["/t/", "tiger"],
  ["/d/", "dog"], ["/s/", "sun"], ["/h/", "hat"], ["/w/", "wolf"],
];
const ladder = ["Sound", "Syllables", "Words", "Phrases", "Sentences", "Story"];
const places = ["Start", "Middle", "End"];

type Result = "idle" | "silent" | "tried";

const pickClass =
  "cursor-pointer border-2 border-line bg-bg font-bold text-ink aria-pressed:border-accent aria-pressed:bg-accent-soft";

export function AngelArticDemo() {
  const [sound, setSound] = useState(sounds[5]);
  const [step, setStep] = useState(2);
  const [place, setPlace] = useState(0);
  const [result, setResult] = useState<Result>("idle");
  const [xp, setXp] = useState(0);

  const reset = () => setResult("idle");
  const say = (heardSomething: boolean) => {
    if (heardSomething) {
      setResult("tried");
      setXp((x) => x + 10);
    } else setResult("silent");
  };

  return (
    <div className={demoBoxClass}>
      <div className={demoLabelClass}>1 · Pick a sound</div>
      <div className="flex flex-wrap gap-2">
        {sounds.map((s) => (
          <button key={s[0]} type="button" aria-pressed={sound[0] === s[0]} onClick={() => { setSound(s); reset(); }} className={`${pickClass} rounded-xl px-4 py-2`}>
            {s[0]}
          </button>
        ))}
      </div>

      <div className={`${demoLabelClass} mt-6`}>2 · Climb the ladder</div>
      <div className="flex flex-wrap gap-2">
        {ladder.map((l, i) => (
          <button key={l} type="button" aria-pressed={step === i} onClick={() => { setStep(i); reset(); }} className={`${pickClass} rounded-full px-3.5 py-1.5 text-sm`}>
            {i < step ? "✓ " : ""}{l}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border-2 border-line bg-surface p-5 text-center">
          <div className="mb-3 flex justify-center gap-1.5">
            {places.map((p, i) => (
              <button key={p} type="button" aria-pressed={place === i} onClick={() => { setPlace(i); reset(); }} className={`${pickClass} rounded-full px-3 py-1 text-xs`}>
                {p}
              </button>
            ))}
          </div>
          <div className="font-display text-5xl text-ink">
            <span className="text-accent">{sound[1][0]}</span>{sound[1].slice(1)}
          </div>
          <p className="mt-1 text-sm font-semibold text-muted">{ladder[step]} · {places[place].toLowerCase()} of the word</p>
          <div className="mt-4 flex justify-center gap-2">
            <button type="button" className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-extrabold text-white"><Volume2 size={15} aria-hidden="true" /> Listen</button>
            <button type="button" className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-line bg-bg px-4 py-2 text-sm font-extrabold text-ink"><Eye size={15} aria-hidden="true" /> Watch mouth</button>
          </div>
        </div>

        <div className="rounded-3xl border-2 border-line bg-surface p-5">
          <div className={demoLabelClass}>3 · My turn</div>
          <p className="text-sm font-semibold text-ink-soft">Try both buttons to see how feedback stays kind and honest.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => say(true)} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-extrabold text-white"><Mic size={15} aria-hidden="true" /> Say it</button>
            <button type="button" onClick={() => say(false)} className="cursor-pointer rounded-full border-2 border-line bg-bg px-4 py-2 text-sm font-extrabold text-ink">Stay silent</button>
          </div>
          <div aria-live="polite" className="mt-4 min-h-[56px] rounded-2xl bg-bg p-3 text-sm font-bold text-ink">
            {result === "idle" && "Press the microphone when you are ready."}
            {result === "tried" && "Lovely try! Effort is always praised. +10 XP."}
            {result === "silent" && "No sound was heard, so there is no score. Let\u2019s try again together."}
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-ink"><Star size={15} aria-hidden="true" className="text-gold" /> {xp} XP <span className="font-semibold text-muted">· XP is never lost</span></div>
        </div>
      </div>
    </div>
  );
}
