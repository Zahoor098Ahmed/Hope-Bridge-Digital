import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cx } from "./ui";

/* Hand-drawn line illustrations: one per benefit. Shared ink stroke, flat pastel accents. */
const INK = "#10201f";

function Doodle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke={INK}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

const Spark = ({ x, y, s = 6 }: { x: number; y: number; s?: number }) => (
  <path d={`M${x} ${y - s}v${s * 2}M${x - s} ${y}h${s * 2}`} strokeWidth="2.6" />
);

const art = {
  calm: (c?: string) => (
    <Doodle className={c}>
      {/* cloud + notes */}
      <path d="M28 52a12 12 0 0 1 4-23 16 16 0 0 1 30-3 13 13 0 0 1 8 26z" fill="#fff" />
      <path d="M150 34v-20l16-4v18" />
      <circle cx="146" cy="36" r="5" fill={INK} />
      <circle cx="162" cy="32" r="5" fill={INK} />
      {/* leafy branch */}
      <path d="M170 196c-6-40 0-76 18-104" />
      <path d="M174 160c-20-2-32-16-32-32 20 0 32 14 32 32zM178 132c14-6 22-18 20-32-14 4-22 16-20 32zM174 112c-14-1-24-9-26-22 14 0 24 8 26 22z" fill="#8be0c3" />
      {/* face */}
      <path d="M78 66c-6-14 4-22 12-16 2-10 16-10 18 0 8-6 18 2 12 16" fill="#ffd0e6" />
      <circle cx="96" cy="124" r="48" fill="#fff" />
      <path d="M46 118C44 62 148 62 146 118" strokeWidth="4" />
      <rect x="34" y="108" width="20" height="40" rx="10" fill="#ff8fb1" />
      <rect x="138" y="108" width="20" height="40" rx="10" fill="#ff8fb1" />
      <path d="M72 122q7 7 14 0M104 122q7 7 14 0M86 142q10 9 20 0" />
      <path d="M70 108l12-3M110 105l12 3" strokeWidth="2.4" />
      <circle cx="68" cy="136" r="6" fill="#ffb3cb" stroke="none" />
      <circle cx="124" cy="136" r="6" fill="#ffb3cb" stroke="none" />
      <path d="M30 196h140" />
      <path d="M62 170c10 6 20 8 34 8s24-2 34-8" />
      <Spark x={22} y={92} s={7} />
      <Spark x={176} y={62} s={6} />
    </Doodle>
  ),
  lang: (c?: string) => (
    <Doodle className={c}>
      <path d="M22 28h96a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14H64l-26 24V108H22a14 14 0 0 1-14-14V42a14 14 0 0 1 14-14z" fill="#fff" />
      <text x="48" y="92" fontSize="62" fontWeight="800" fill={INK} stroke="none" fontFamily="Georgia, serif">A</text>
      <path d="M100 56h14M100 70h14" strokeWidth="2.6" />
      <path d="M88 116h84a14 14 0 0 1 14 14v38a14 14 0 0 1-14 14h-14v22l-26-22H88a14 14 0 0 1-14-14v-38a14 14 0 0 1 14-14z" fill="#ffe08a" />
      <text x="96" y="168" fontSize="58" fontWeight="800" fill={INK} stroke="none">ع</text>
      <path d="M176 28c8 6 8 18 0 24M186 20c14 12 14 36 0 48" strokeWidth="2.6" />
      <path d="M26 150c-8-6-10-10-10-14a6 6 0 0 1 10-3 6 6 0 0 1 10 3c0 4-2 8-10 14z" fill="#ff6b4a" />
      <Spark x={150} y={96} s={5} />
      <circle cx="40" cy="180" r="3" fill={INK} stroke="none" />
      <circle cx="52" cy="186" r="3" fill={INK} stroke="none" />
      <circle cx="64" cy="180" r="3" fill={INK} stroke="none" />
    </Doodle>
  ),
  demo: (c?: string) => (
    <Doodle className={c}>
      <rect x="52" y="10" width="82" height="164" rx="20" fill="#fff" />
      <rect x="60" y="20" width="66" height="144" rx="13" fill="#fff8e6" strokeWidth="2.4" />
      <path d="M81 28h24" strokeWidth="4" />
      <rect x="66" y="42" width="54" height="20" rx="6" fill="#b7aaff" strokeWidth="2.2" />
      <rect x="66" y="70" width="25" height="25" rx="7" fill="#8be0c3" strokeWidth="2.2" />
      <rect x="95" y="70" width="25" height="25" rx="7" fill="#ffb3cb" strokeWidth="2.2" />
      <rect x="66" y="100" width="54" height="34" rx="8" fill="#ffd25a" strokeWidth="2.2" />
      <path d="M88 108l16 9-16 9z" fill="#ff6b4a" strokeWidth="2.4" />
      <rect x="66" y="140" width="54" height="10" rx="5" fill="#fff" strokeWidth="2" />
      {/* tapping hand */}
      <circle cx="132" cy="138" r="24" strokeDasharray="3 6" />
      <circle cx="132" cy="138" r="13" strokeDasharray="2 5" />
      <path d="M124 150v-28c0-7 12-7 12 0v16l10-3c6-2 9 4 5 8l-10 14c-3 4-6 6-10 6h-5c-6 0-8-6-8-13z" fill="#fff" />
      <Spark x={36} y={48} s={7} />
      <Spark x={174} y={86} s={6} />
      <Spark x={30} y={120} s={5} />
    </Doodle>
  ),
  offline: (c?: string) => (
    <Doodle className={c}>
      <path d="M22 72a108 108 0 0 1 156 0M46 96a74 74 0 0 1 108 0M70 120a38 38 0 0 1 60 0" strokeWidth="6" />
      <circle cx="100" cy="138" r="7" fill={INK} />
      <path d="M26 176L174 24" stroke="#ff6b4a" strokeWidth="8" />
      <rect x="40" y="150" width="120" height="44" rx="12" fill="#fff" />
      <rect x="50" y="158" width="24" height="28" rx="6" fill="#ffd25a" strokeWidth="2.4" />
      <rect x="80" y="158" width="24" height="28" rx="6" fill="#ffb3cb" strokeWidth="2.4" />
      <rect x="110" y="158" width="24" height="28" rx="6" fill="#8be0c3" strokeWidth="2.4" />
      <path d="M142 168l6 6 10-12" strokeWidth="3.2" />
      <Spark x={26} y={30} s={7} />
      <Spark x={176} y={130} s={5} />
    </Doodle>
  ),
  private: (c?: string) => (
    <Doodle className={c}>
      <path d="M100 8l62 22v56c0 40-28 66-62 84-34-18-62-44-62-84V30z" fill="#fff" />
      <path d="M100 24l46 16v44c0 30-20 50-46 64-26-14-46-34-46-64V40z" fill="#e6f7f0" strokeWidth="2.2" />
      <rect x="74" y="80" width="52" height="44" rx="10" fill="#8be0c3" />
      <path d="M82 80V68a18 18 0 0 1 36 0v12" strokeWidth="4" />
      <circle cx="100" cy="98" r="5.5" fill={INK} />
      <path d="M100 103v12" />
      <path d="M164 118l8 8 14-16" strokeWidth="4" stroke="#18a57b" />
      <Spark x={30} y={26} s={7} />
      <Spark x={176} y={44} s={5} />
      <Spark x={22} y={150} s={5} />
    </Doodle>
  ),
  save: (c?: string) => (
    <Doodle className={c}>
      <path d="M20 108v44a40 12 0 0 0 80 0v-44" fill="#ffd25a" />
      <path d="M20 130a40 12 0 0 0 80 0" />
      <ellipse cx="60" cy="108" rx="40" ry="12" fill="#ffe68a" />
      <path d="M36 118v10M60 122v10M84 118v10" strokeWidth="2.2" />
      <path d="M20 84v10a40 12 0 0 0 80 0V84" fill="#ffd25a" />
      <ellipse cx="60" cy="84" rx="40" ry="12" fill="#ffe68a" />
      <circle cx="146" cy="116" r="38" fill="#fff" />
      <circle cx="146" cy="116" r="29" strokeDasharray="3 5" strokeWidth="2.4" />
      <path d="M146 136c-17-11-24-18-24-26a11 11 0 0 1 24-3 11 11 0 0 1 24 3c0 8-7 15-24 26z" fill="#ff6b4a" />
      <path d="M96 38l50-4 14 22-50 4z" fill="#8be0c3" />
      <text x="106" y="56" fontSize="18" fontWeight="800" fill={INK} stroke="none" transform="rotate(-4 120 50)">FREE</text>
      <circle cx="102" cy="42" r="3" fill="#fff" />
      <Spark x={34} y={40} s={7} />
      <Spark x={176} y={170} s={6} />
    </Doodle>
  ),
  fast: (c?: string) => (
    <Doodle className={c}>
      <circle cx="100" cy="116" r="62" fill="#fff" />
      <circle cx="100" cy="116" r="50" strokeWidth="2.2" />
      <rect x="86" y="34" width="28" height="14" rx="4" fill="#b7aaff" />
      <path d="M100 48v6M148 66l8-8" strokeWidth="4" />
      <path d="M100 116V80M100 116l24 14" strokeWidth="5" />
      <circle cx="100" cy="116" r="5" fill={INK} />
      <path d="M100 74v5M100 153v5M58 116h5M137 116h5M70 86l3 3M127 143l3 3M70 146l3-3M127 89l3-3" strokeWidth="2.4" />
      <path d="M154 90l-18 30h14l-8 24 26-34h-16z" fill="#ffd25a" />
      <path d="M36 52l-14-9M164 46l12-9M100 26V10" />
      <path d="M22 130h20M14 146h24" strokeWidth="2.6" />
      <Spark x={26} y={90} s={6} />
    </Doodle>
  ),
  home: (c?: string) => (
    <Doodle className={c}>
      <circle cx="162" cy="34" r="16" fill="#ffe08a" />
      <path d="M162 6v8M190 34h-8M182 14l-6 6M142 14l6 6" strokeWidth="2.6" />
      <path d="M26 98L100 34l74 64" strokeWidth="4" />
      <path d="M44 92v68h112V92" fill="#fff" />
      <path d="M132 54V36h16v34" fill="#fff" />
      <rect x="86" y="118" width="28" height="42" rx="5" fill="#ffe08a" />
      <circle cx="108" cy="140" r="2.5" fill={INK} />
      <rect x="56" y="104" width="22" height="22" rx="4" fill="#cfe9ff" strokeWidth="2.4" />
      <rect x="122" y="104" width="22" height="22" rx="4" fill="#cfe9ff" strokeWidth="2.4" />
      <path d="M100 112c-10-7-14-11-14-15a6 6 0 0 1 14-2 6 6 0 0 1 14 2c0 4-4 8-14 15z" fill="#ff6b4a" transform="translate(0 -22)" />
      {/* family */}
      <circle cx="36" cy="150" r="7" fill="#b7aaff" />
      <path d="M36 158v22M24 170h24" />
      <circle cx="170" cy="144" r="8" fill="#8be0c3" />
      <path d="M170 153v28M156 168h28" />
      <circle cx="154" cy="168" r="0" />
      <path d="M12 190h176" />
      <path d="M84 190c4-10 8-14 16-14s12 4 16 14" strokeWidth="2.4" />
    </Doodle>
  ),
};

type Item = { key: keyof typeof art; title: string; text: string; bg: string; pos: string; art: string };

const items: Item[] = [
  { key: "calm", title: "Made for sensory needs", text: "Calm colours, no flashing, large targets and a Calm mode. Built around how autistic children experience a screen.", bg: "#fde1f8", pos: "lg:col-start-1 lg:row-start-1 lg:row-span-2", art: "mx-auto mt-auto w-[88%] max-w-[320px]" },
  { key: "lang", title: "English & Arabic", text: "Both languages first-class, with right-to-left layouts.", bg: "#7dffd0", pos: "lg:col-start-2 lg:row-start-1", art: "w-[112px] shrink-0 sm:w-[140px] lg:absolute lg:right-2 lg:bottom-2 lg:h-[78%] lg:w-auto lg:aspect-square" },
  { key: "private", title: "Private & kid-safe", text: "Progress stays on the device. No ads.", bg: "#e9eef7", pos: "lg:col-start-2 lg:row-start-2", art: "w-[112px] shrink-0 sm:w-[140px] lg:absolute lg:right-2 lg:bottom-2 lg:h-[78%] lg:w-auto lg:aspect-square" },
  { key: "demo", title: "Try before you download", text: "Every app page has a live, interactive demo, so you can see exactly how it works first.", bg: "#fdeeb4", pos: "lg:col-start-3 lg:row-start-1 lg:row-span-2", art: "mx-auto mt-auto w-[84%] max-w-[310px]" },
  { key: "offline", title: "Works offline", text: "The Angel Talk core board works without internet, so a child can always communicate.", bg: "#b3fbff", pos: "lg:col-start-4 lg:row-start-1 lg:row-span-2", art: "mx-auto mt-auto w-[86%] max-w-[320px]" },
  { key: "save", title: "Affordable", text: "BloomLearn's core is free. No Angel Talk lock-in.", bg: "#ffdcc7", pos: "lg:col-start-1 lg:row-start-3", art: "w-[112px] shrink-0 sm:w-[140px] lg:absolute lg:right-2 lg:bottom-2 lg:h-[80%] lg:w-auto lg:aspect-square" },
  { key: "fast", title: "Ready in minutes", text: "Set up Angel Talk in about 90 seconds, or build a whole board with one spoken sentence.", bg: "#e4deff", pos: "lg:col-span-2 lg:col-start-2 lg:row-start-3", art: "w-[120px] shrink-0 sm:w-[150px] lg:absolute lg:right-6 lg:bottom-2 lg:h-[88%] lg:w-auto lg:aspect-square" },
  { key: "home", title: "Home, school & therapy", text: "One family of apps for parents, teachers and therapists.", bg: "#e5f8b8", pos: "lg:col-start-4 lg:row-start-3", art: "w-[112px] shrink-0 sm:w-[140px] lg:absolute lg:right-2 lg:bottom-2 lg:h-[80%] lg:w-auto lg:aspect-square" },
];

export function WhyUsBento() {
  return (
    <div className="grid auto-rows-auto gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[260px]">
      {items.map((it, i) => {
        const tall = it.pos.includes("row-span-2");
        const wide = it.pos.includes("col-span-2");
        return (
          <Reveal key={it.key} delay={(i % 4) * 70} className={cx("min-h-0", wide && "sm:col-span-2", it.pos)}>
            <article
              style={{ backgroundColor: it.bg }}
              className={cx(
                "group relative h-full overflow-hidden p-5 text-[#10201f] transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-7",
                // slight top/bottom swell, like the reference's soft arched cards
                "[border-radius:2.4rem/2rem] lg:[border-radius:2.8rem/2.2rem]",
                tall
                  ? "flex min-h-[380px] flex-col lg:min-h-0"
                  : "grid min-h-[190px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:gap-4 lg:flex lg:min-h-0 lg:flex-col lg:items-stretch lg:gap-0"
              )}
            >
              <div className="min-w-0">
                <h3 className={cx("font-display leading-[1.05] tracking-[0.01em]", tall ? "text-[1.7rem] sm:text-[1.9rem]" : "text-[1.3rem] sm:text-[1.45rem] lg:max-w-[58%]")}>
                  {it.title}
                </h3>
                <p className={cx("mt-2.5 leading-snug font-semibold text-[#10201f]/70", tall ? "max-w-[94%] text-[0.95rem] sm:text-[0.92rem]" : "text-[0.88rem] lg:max-w-[54%] lg:text-[0.85rem]")}>
                  {it.text}
                </p>
              </div>
              {art[it.key](cx(it.art, "transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-[1.04]"))}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
