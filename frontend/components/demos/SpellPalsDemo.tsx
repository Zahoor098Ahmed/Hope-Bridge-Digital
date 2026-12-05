"use client";

import { useMemo, useState } from "react";
import { Volume2, Star } from "lucide-react";
import { demoBoxClass, demoLabelClass } from "@/components/ui";

const levels: [string, string, string, string][] = [
  ["Seedling", "cat", "🐱", "Starts with C"],
  ["Sprout", "frog", "🐸", "Starts with F and ends with G"],
  ["Star Speller", "apple", "🍎", "Starts with A and ends with E"],
  ["Word Wizard", "rabbit", "🐰", "Starts with R and ends with T"],
  ["Champion", "elephant", "🐘", "Starts with E and ends with T"],
];
const decoys = "QXZJ";
const pickClass =
  "cursor-pointer border-2 border-line bg-bg font-bold text-ink aria-pressed:border-accent aria-pressed:bg-accent-soft";

export function SpellPalsDemo() {
  const [lv, setLv] = useState(1);
  const [placed, setPlaced] = useState<number[]>([]);
  const [oops, setOops] = useState(0);
  const [stars, setStars] = useState(0);
  const [, name, emoji, hint] = levels[lv];

  const tiles = useMemo(() => {
    const letters = [...name.toUpperCase(), ...decoys.slice(0, Math.min(1 + lv, 4))];
    // fixed pseudo-shuffle so server and client render the same tiles
    return letters.map((c, i) => ({ c, k: (i * 7 + lv * 3) % letters.length })).sort((a, b) => a.k - b.k || a.c.localeCompare(b.c)).map((t) => t.c);
  }, [name, lv]);

  const done = placed.length === name.length;
  const tap = (i: number) => {
    if (placed.includes(i) || done) return;
    if (tiles[i] === name[placed.length].toUpperCase()) {
      const next = [...placed, i];
      setPlaced(next);
      setOops(0);
      if (next.length === name.length) setStars((s) => s + 3);
    } else setOops((o) => o + 1);
  };
  const choose = (i: number) => { setLv(i); setPlaced([]); setOops(0); };

  return (
    <div className={demoBoxClass}>
      <div className={demoLabelClass}>1 · Pick a level</div>
      <div className="flex flex-wrap gap-2">
        {levels.map((l, i) => (
          <button key={l[0]} type="button" aria-pressed={lv === i} onClick={() => choose(i)} className={`${pickClass} rounded-full px-3.5 py-1.5 text-sm`}>
            {i + 1} · {l[0]}
          </button>
        ))}
      </div>

      <div className={`${demoLabelClass} mt-6`}>2 · Spell the word</div>
      <div className="mx-auto max-w-[520px] rounded-3xl border-2 border-line bg-surface p-5 text-center">
        <div className="text-6xl" aria-hidden="true">{emoji}</div>
        <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-muted"><Volume2 size={14} aria-hidden="true" /> Tap the letters in order</p>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5" aria-label="Your spelling">
          {name.split("").map((_, i) => (
            <span key={i} className={`grid size-11 place-items-center rounded-xl border-2 font-display text-2xl uppercase ${placed[i] !== undefined ? "border-[#3ccf9a] bg-[#d9f7f2] text-[#10201f]" : "border-dashed border-line bg-bg text-ink"}`}>
              {placed[i] !== undefined ? tiles[placed[i]] : ""}
            </span>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {tiles.map((c, i) => (
            <button key={i} type="button" disabled={placed.includes(i)} onClick={() => tap(i)} className="size-11 cursor-pointer rounded-xl bg-accent font-display text-2xl text-white transition active:scale-95 disabled:opacity-25">
              {c}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-4 rounded-2xl bg-bg p-3 text-sm font-bold text-ink">
          {done ? "Great spelling! ⭐⭐⭐" : oops ? `Try again! Hint: ${hint.toLowerCase()}. No timer, no penalty.` : `Hint: ${hint.toLowerCase()}.`}
        </div>
        {done && (
          <button type="button" onClick={() => setPlaced([])} className="mt-3 cursor-pointer rounded-full bg-accent px-5 py-2 text-sm font-extrabold text-white">Play again</button>
        )}
        <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-ink"><Star size={15} aria-hidden="true" className="text-gold" /> {stars} stars</div>
      </div>
    </div>
  );
}
