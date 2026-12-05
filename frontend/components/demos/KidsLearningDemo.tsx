"use client";

import { useMemo, useState } from "react";
import { Volume2, Star, Coins } from "lucide-react";
import { demoBoxClass, demoLabelClass } from "@/components/ui";
import { speak } from "@/lib/speak";

type Subject = "English" | "Maths" | "Science";
// [question, options (first one is correct), correct index before shuffling]
const bank: Record<Subject, [string, string[], number][]> = {"English": [["Which word starts with the sound /s/?", ["sun", "moon", "tree"], 0], ["Which word rhymes with “cat”?", ["hat", "dog", "sun"], 0], ["Pick the noun: “The dog runs fast.”", ["dog", "runs", "fast"], 0], ["Which word means the same as “big”?", ["large", "tiny", "thin"], 0], ["Choose the right word: “They ___ happy.”", ["are", "is", "am"], 0], ["Which word is an adverb? “She spoke quietly.”", ["quietly", "spoke", "she"], 0]], "Maths": [["What is 3 + 2?", ["5", "4", "6"], 0], ["What is 7 + 6?", ["13", "12", "14"], 0], ["What is 6 × 4?", ["24", "20", "18"], 0], ["What is 3/4 of 20?", ["15", "12", "16"], 0], ["What is 25% of 80?", ["20", "25", "40"], 0], ["Solve: 2x + 3 = 11. What is x?", ["4", "3", "5"], 0]], "Science": [["Which animal lives in water?", ["fish", "cat", "bird"], 0], ["What do plants need to grow?", ["sunlight and water", "chocolate", "plastic"], 0], ["Which part of a plant takes in water?", ["roots", "flower", "leaf"], 0], ["Animals that eat only plants are called…", ["herbivores", "carnivores", "predators"], 0], ["Which planet is closest to the Sun?", ["Mercury", "Earth", "Mars"], 0], ["Which organ pumps blood around the body?", ["heart", "lungs", "stomach"], 0]]};
const subjects: [Subject, string][] = [["English", "📚"], ["Maths", "🔢"], ["Science", "🧪"]];
const balloon = ["bg-[#ff6b6b]", "bg-[#4dabf7]", "bg-[#ffd43b] text-[#10201f]"];
const pickClass =
  "cursor-pointer border-2 border-line bg-bg font-bold text-ink aria-pressed:border-accent aria-pressed:bg-accent-soft";

export function KidsLearningDemo() {
  const [subject, setSubject] = useState<Subject>("Maths");
  const [year, setYear] = useState(2);
  const [picked, setPicked] = useState<string | null>(null);
  const [stars, setStars] = useState(0);
  const [coins, setCoins] = useState(0);

  const [question, options] = bank[subject][year];
  const answer = options[0];
  // fixed rotation (not random) so the server and the browser draw the same balloons
  const shuffled = useMemo(() => options.map((_, i) => options[(i + year + 1) % options.length]), [options, year]);

  const reset = () => setPicked(null);
  const choose = (o: string) => {
    if (picked === answer) return;
    setPicked(o);
    if (o === answer) { setStars((s) => s + 1); setCoins((c) => c + 5); }
  };

  return (
    <div className={demoBoxClass}>
      <div className={demoLabelClass}>1 · Pick a subject and a year</div>
      <div className="flex flex-wrap gap-2">
        {subjects.map(([s, e]) => (
          <button key={s} type="button" aria-pressed={subject === s} onClick={() => { setSubject(s); reset(); }} className={`${pickClass} rounded-full px-4 py-1.5 text-sm`}>{e} {s}</button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4, 5].map((y) => (
          <button key={y} type="button" aria-pressed={year === y} onClick={() => { setYear(y); reset(); }} className={`${pickClass} rounded-full px-3.5 py-1.5 text-sm`}>Year {y + 1}</button>
        ))}
      </div>

      <div className={`${demoLabelClass} mt-6`}>2 · Balloon Pop</div>
      <div className="mx-auto max-w-[560px] rounded-3xl border-2 border-line bg-surface p-5 text-center">
        <p className="font-display text-2xl leading-snug text-ink">{question}</p>
        <button type="button" onClick={() => speak(question)} className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-line bg-bg px-4 py-1.5 text-sm font-extrabold text-ink"><Volume2 size={15} aria-hidden="true" /> Hear it</button>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {shuffled.map((o, i) => (
            <button key={o} type="button" onClick={() => choose(o)} className={`${balloon[i % 3]} min-w-[88px] cursor-pointer rounded-[999px] px-5 py-6 text-lg font-extrabold text-white shadow-soft transition active:scale-95 ${picked === o && o !== answer ? "opacity-40" : ""} ${picked === answer && o === answer ? "ring-4 ring-[#3ccf9a]" : ""}`}>
              {o}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-4 min-h-[44px] rounded-2xl bg-bg p-3 text-sm font-bold text-ink">
          {picked === null && "Tap the balloon with the right answer."}
          {picked !== null && picked !== answer && "Nearly! Have another go. There is no timer and nothing is lost."}
          {picked === answer && "Brilliant! You earned a star and 5 coins ⭐"}
        </div>
        <div className="mt-3 flex items-center justify-center gap-5 text-sm font-extrabold text-ink">
          <span className="inline-flex items-center gap-1.5"><Star size={15} aria-hidden="true" className="text-gold" /> {stars}</span>
          <span className="inline-flex items-center gap-1.5"><Coins size={15} aria-hidden="true" className="text-gold" /> {coins}</span>
          <span className="font-semibold text-muted">Never lost</span>
        </div>
      </div>
    </div>
  );
}
