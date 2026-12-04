"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Folder, FolderTree, Mic, PersonStanding } from "lucide-react";

const INK = "#10201f";
const BADGES: [string, string, string][] = [
  ["1st", "#7a5af5", "#fde1f8"],
  ["2nd", "#18a57b", "#7dffd0"],
  ["3rd", "#ef7d4f", "#fdeeb4"],
  ["4th", "#4f46e5", "#b3fbff"],
];
const VERB_SETS = [
  ["Go", "Went", "Gone", "Going"],
  ["Eat", "Ate", "Eaten", "Eating"],
  ["Run", "Ran", "Run", "Running"],
  ["Play", "Played", "Played", "Playing"],
];
const TREE: { depth: number; label: string; kind: "root" | "cat" | "word"; color?: string }[] = [
  { depth: 0, label: "Fruits", kind: "root" },
  { depth: 1, label: "Citrus", kind: "cat", color: "#f59e0b" },
  { depth: 2, label: "Orange", kind: "word" },
  { depth: 2, label: "Lemon", kind: "word" },
  { depth: 1, label: "Berries", kind: "cat", color: "#f43f5e" },
  { depth: 2, label: "Strawberry", kind: "word" },
  { depth: 2, label: "Grapes", kind: "word" },
];

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.calm === "true";
    if (calm || !("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

function Panel({ kicker, title, bg, children, innerRef }: { kicker: string; title: ReactNode; bg: string; children: ReactNode; innerRef: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={innerRef}
      style={{ backgroundColor: bg }}
      className="relative h-full overflow-hidden rounded-[32px] border-2 border-[#10201f] p-6 text-[#10201f] shadow-[6px_6px_0_#10201f] sm:p-9"
    >
      <span aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 size-44 rounded-full bg-white/50" />
      <span className="relative mb-4 inline-block rounded-full border-2 border-[#10201f] bg-white px-3.5 py-1 text-xs font-extrabold tracking-[0.18em] uppercase">
        {kicker}
      </span>
      <div className="relative">{title}</div>
      <div className="relative">{children}</div>
    </div>
  );
}

export function AngelExtras({ emClass }: { emClass: string }) {
  const [vRef, vOn] = useInView<HTMLDivElement>();
  const [aRef, aOn] = useInView<HTMLDivElement>();
  const [step, setStep] = useState(0); // tree reveal count
  const [set, setSet] = useState(0);
  const [typed, setTyped] = useState(0);
  const [flipKey, setFlipKey] = useState(0);
  const [hot, setHot] = useState(-1);
  const calm = () => document.documentElement.dataset.calm === "true";

  // Voice Add: tree builds up, holds, then replays forever
  useEffect(() => {
    if (!aOn) return;
    if (calm()) return setStep(TREE.length);
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setStep(Math.min(n, TREE.length + 1));
      if (n > TREE.length + 7) n = -1; // hold ~3.5s, then restart
      if (n === -1) setStep(0);
    }, 520);
    return () => clearInterval(id);
  }, [aOn]);

  // Smart verbs: type the base verb, then the four forms flip in, then next verb
  useEffect(() => {
    if (!vOn || calm()) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    (async () => {
      let i = 0;
      while (!cancelled) {
        const word = VERB_SETS[i % VERB_SETS.length][0];
        for (let c = word.length; c >= 0 && !cancelled; c--) { setTyped(c); await wait(60); }
        setSet(i % VERB_SETS.length);
        for (let c = 0; c <= word.length && !cancelled; c++) { setTyped(c); await wait(140); }
        await wait(250);
        setFlipKey((k) => k + 1);
        for (let h = 0; h < 4 && !cancelled; h++) { setHot(h); await wait(420); }
        setHot(-1);
        await wait(1800);
        i++;
      }
    })();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, [vOn]);

  const forms = VERB_SETS[set];
  const base = forms[0];
  const done = step > TREE.length;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <style>{`
        @keyframes ae-flip { 0%{transform:rotateX(90deg);opacity:0} 100%{transform:rotateX(0);opacity:1} }
        @keyframes ae-bar { 0%,100%{transform:scaleY(.25)} 50%{transform:scaleY(1)} }
        @keyframes ae-pop { 0%{transform:scale(.6);opacity:0} 70%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }
        @keyframes ae-link { 0%{stroke-dashoffset:40} 100%{stroke-dashoffset:0} }
      `}</style>

      <Panel
        innerRef={vRef}
        kicker="01 · Smart verbs"
        bg="#fde1f8"
        title={
          <h2 className="mb-3 text-[clamp(1.8rem,3vw,2.7rem)] leading-[1.05] tracking-[0.01em]">
            Add a verb once. <span className={emClass}>Get all four forms.</span>
          </h2>
        }
      >
        <p className="mb-6 max-w-[52ch] font-medium text-[#1b3b3f]">
          Each form gets a colour-coded badge and shares the same picture. Edit one, and the others follow.
        </p>

        {/* the "add a verb" field */}
        <div className="mb-5 flex items-center gap-3 rounded-2xl border-2 border-[#10201f] bg-white p-3 shadow-[3px_3px_0_#10201f]">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border-2 border-[#10201f] bg-[#ffe45e] font-display text-xl">+</span>
          <span className="text-sm font-bold text-[#10201f]/50">New verb:</span>
          <span className="font-display text-xl">
            {base.slice(0, typed)}
            <span className="ml-0.5 inline-block h-5 w-[3px] translate-y-1 bg-[#10201f] motion-safe:animate-pulse" />
          </span>
          <span className="ml-auto rounded-full border-2 border-[#10201f] bg-[#7dffd0] px-3 py-1 text-xs font-extrabold">Add</span>
        </div>

        {/* connector from field to tiles */}
        <svg aria-hidden="true" viewBox="0 0 400 26" preserveAspectRatio="none" className="-mt-1 mb-1 h-6 w-full">
          {[50, 150, 250, 350].map((x, i) => (
            <path key={`${i}-${flipKey}`} d={`M200 0 C200 14 ${x} 10 ${x} 26`} fill="none" stroke="#10201f" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 6"
              style={{ animation: "ae-link .6s ease-out both", animationDelay: `${i * 90}ms`, opacity: 0.7 }} />
          ))}
        </svg>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {BADGES.map(([b, c, bg], i) => (
            <div
              key={i}
              style={{ backgroundColor: bg, transitionDelay: vOn ? `${i * 110}ms` : "0ms", rotate: i % 2 ? "2deg" : "-2deg" }}
              className={`relative rounded-2xl border-2 border-[#10201f] px-3 pt-9 pb-5 text-center shadow-[3px_3px_0_#10201f] transition-[translate,scale,opacity,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-[5px_6px_0_#10201f] ${
                vOn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              } ${hot === i ? "scale-[1.1] shadow-[6px_7px_0_#10201f]" : "scale-100"}`}
            >
              <span className="absolute top-2.5 right-2.5 rounded-full border-2 border-[#10201f] px-2 py-0.5 text-[0.68rem] font-extrabold text-white" style={{ background: c }}>
                {b}
              </span>
              <div className="flex justify-center" style={{ color: c }} aria-hidden="true">
                <PersonStanding size={36} strokeWidth={2.2} className={hot === i ? "motion-safe:animate-sway" : ""} />
              </div>
              <b key={`${set}-${flipKey}-${i}`} className="mt-2 block font-display text-xl" style={{ animation: "ae-flip .5s ease-out both", animationDelay: `${i * 90}ms` }}>
                {forms[i]}
              </b>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2 text-sm font-bold">
          <span className="size-2.5 rounded-full bg-[#10201f] motion-safe:animate-pulse" /> One picture, four badges — always in sync.
        </div>
      </Panel>

      <Panel
        innerRef={aRef}
        kicker="02 · Voice Add"
        bg="#e4deff"
        title={
          <h2 className="mb-6 text-[clamp(1.8rem,3vw,2.7rem)] leading-[1.05] tracking-[0.01em]">
            Build a whole board <span className={emClass}>by speaking</span>
          </h2>
        }
      >
        <div className="mb-6 flex items-center gap-4 rounded-2xl border-2 border-[#10201f] bg-white p-4 shadow-[3px_3px_0_#10201f]">
          <span className="relative grid size-12 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-[#ffe45e]">
            {aOn && !done && <span className="absolute inset-0 rounded-full bg-[#ffe45e] motion-safe:animate-ping" />}
            <Mic size={22} className="relative" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex h-6 items-center gap-[3px]" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="w-[4px] flex-1 origin-center rounded-full bg-[#7a5af5]"
                  style={{
                    height: "100%",
                    transform: "scaleY(.25)",
                    animation: aOn && !done ? `ae-bar ${0.5 + (i % 5) * 0.12}s ease-in-out ${i * 40}ms infinite` : "none",
                  }}
                />
              ))}
            </div>
            <q className="block font-sans text-[0.9rem] leading-snug font-bold">
              category fruits, sub category citrus, words orange and lemon, sub category berries, words strawberry and grapes
            </q>
          </div>
        </div>
        <ul className="grid gap-1.5 font-semibold">
          {TREE.map((t, i) => (
            <li
              key={t.label}
              style={{ marginLeft: t.depth * 22 }}
              className={`flex w-fit items-center gap-2 rounded-xl border-2 border-[#10201f] bg-white px-3 py-1.5 text-sm shadow-[2px_2px_0_#10201f] transition-[translate,opacity] duration-500 ${
                i < step ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
              }`}
            >
              {t.kind === "root" ? <FolderTree size={15} className="text-[#7a5af5]" aria-hidden="true" /> : t.kind === "cat" ? <Folder size={15} style={{ color: t.color }} aria-hidden="true" /> : <span className="size-2 rounded-full bg-[#10201f]" />}
              {t.label}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span
            key={String(done)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-[#7dffd0] px-4 py-2 text-sm font-extrabold shadow-[3px_3px_0_#10201f]"
            style={{ opacity: done ? 1 : 0.35, animation: done ? "ae-pop .5s ease-out both" : "none" }}
          >
            ✓ Confirm &amp; create
          </span>
          <p className="min-w-[200px] flex-1 text-[0.9rem] font-medium text-[#1b3b3f]">
            Everything appears in an editable review list first. Nothing is created until you confirm.
          </p>
        </div>
      </Panel>
    </div>
  );
}
