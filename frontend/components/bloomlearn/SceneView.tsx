import type { CSSProperties } from "react";
import type { Lang, Motion, Scene, SceneBg } from "@/lib/bloomlearn-lessons";
import { cx } from "@/components/ui";
import { Emoji } from "@/components/Emoji";

// Backdrops are pure CSS so lessons need no image files.
const backdrops: Record<SceneBg, string> = {
  garden: "linear-gradient(to bottom, #bfe6ff 0%, #e6f6ff 58%, #a7dc8f 58%, #86c972 100%)",
  soil:
    "linear-gradient(to bottom, #cdeeff 0%, #e8f7ff 30%, #8fcf72 30%, #7bbf5f 34%, #9a6b45 34%, #8a5d3a 60%, #74492c 60%, #643e25 100%)",
  sea: "linear-gradient(to bottom, #9fd8ff 0%, #dff3ff 52%, #4aa8d8 52%, #2f86bf 78%, #23709f 100%)",
  sky: "linear-gradient(to bottom, #8fcfff 0%, #cfeeff 70%, #e9f8ff 100%)",
  desert:
    "radial-gradient(120% 60% at 20% 100%, #e9b96e 0 55%, transparent 56%), radial-gradient(110% 55% at 85% 100%, #f2c98a 0 55%, transparent 56%), linear-gradient(to bottom, #ffd9a3 0%, #ffeccf 55%, #f5cf8f 100%)",
  board: "radial-gradient(120% 90% at 50% 20%, #2f5d4b 0%, #24493c 60%, #1d3c31 100%)",
  room: "linear-gradient(to bottom, #fbeedd 0%, #f6e3cb 68%, #d9b48c 68%, #c99f74 100%)",
};

const motionClass: Record<Motion, string> = {
  pop: "animate-pop",
  grow: "animate-grow origin-bottom",
  rise: "animate-rise",
  rain: "animate-rain",
  away: "animate-away",
  drift: "animate-drift",
  glow: "animate-glow",
  slide: "animate-slide",
};

/** Plant roots, drawn so they can "grow" like the other scene items. */
function Roots() {
  return (
    <svg viewBox="0 0 100 70" className="block w-full" aria-hidden="true">
      <g fill="none" stroke="#f1d7b0" strokeLinecap="round" strokeWidth="3.2">
        <path d="M50 0 V58" />
        <path d="M50 14 C40 22 30 26 18 40" />
        <path d="M50 14 C60 22 70 26 82 40" />
        <path d="M50 30 C42 38 36 46 28 62" />
        <path d="M50 30 C58 38 64 46 72 62" />
        <path d="M30 32 C24 36 18 36 10 34" strokeWidth="2" />
        <path d="M70 32 C76 36 82 36 90 34" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** Background life that keeps every scene moving, like footage: drifting clouds, rolling waves. */
function Ambient({ bg }: { bg: SceneBg }) {
  const clouds = bg === "garden" || bg === "sky" || bg === "desert" || bg === "sea";
  return (
    <>
      {clouds && (
        <>
          <Emoji e="☁️" size="10cqw" className="absolute top-[8%] left-[8%] animate-drift opacity-80 [animation-duration:14s]" />
          <Emoji e="☁️" size="7cqw" className="absolute top-[16%] left-[46%] animate-drift opacity-60 [animation-delay:-5s] [animation-duration:18s]" />
        </>
      )}
      {bg === "sea" && (
        <span
          className="absolute inset-x-[-15%] top-[50%] h-[4cqw] animate-[waves_3.5s_linear_infinite] opacity-60"
          style={{ background: "radial-gradient(circle at 50% 0, transparent 1.6cqw, #dff3ff 1.7cqw) 0 0 / 6cqw 3cqw repeat-x" }}
        />
      )}
    </>
  );
}

/**
 * One frame of a BloomLearn lesson "video" at a given sentence (`line`) of the stage.
 * Sizes use container units (cqw), so the same scene scales from a phone mockup up to a
 * full-screen projector. The parent must be a size container.
 */
export function SceneView({
  scene,
  line = 99,
  lang = "en",
  camera,
  className,
}: {
  scene: Scene;
  /** Sentence being narrated; items with a later `on` stay hidden. */
  line?: number;
  lang?: Lang;
  /** Camera move for the stage (an `animation` style). */
  camera?: CSSProperties;
  className?: string;
}) {
  const dark = scene.bg === "board";
  const big = scene.big?.filter((b) => (b.on ?? 0) <= line).at(-1);
  const visible = scene.items.filter((it) => (it.on ?? 0) <= line && (it.off === undefined || line < it.off));

  return (
    <div className={cx("absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <div className="absolute inset-0 will-change-transform" style={{ background: backdrops[scene.bg], ...camera }}>
        <Ambient bg={scene.bg} />
        {scene.bg === "board" && <div className="absolute inset-[3%] rounded-[2cqw] border-[0.5cqw] border-white/10" />}
        {big && (
          <div
            key={big.t}
            className={cx(
              "absolute inset-x-0 top-[9%] animate-pop text-center font-display leading-none tracking-tight",
              dark ? "text-[#fdf6e3]" : "text-[#1d2a44]"
            )}
            style={{ fontSize: big.t.length > 6 ? "8.5cqw" : "11cqw" }}
          >
            {big.t}
          </div>
        )}
        {visible.map((it) => {
          const key = scene.items.indexOf(it);
          if (it.label)
            return (
              <span
                key={key}
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="absolute -translate-x-1/2 -translate-y-1/2 animate-pop rounded-full bg-white/95 px-[1.6cqw] py-[0.6cqw] text-[max(9px,2cqw)] font-bold whitespace-nowrap text-[#12142b] shadow-float ring-[0.3cqw] ring-[#12a37b]/40"
                style={{ left: `${it.x}%`, top: `${it.y}%`, zIndex: 5 }}
              >
                {it.label[lang]}
              </span>
            );
          return (
            <span
              key={key}
              className="absolute -translate-x-1/2 -translate-y-1/2 leading-none select-none"
              style={{ left: `${it.x}%`, top: `${it.y}%`, fontSize: `${it.s ?? 10}cqw`, zIndex: it.z }}
            >
              <span
                className={cx("block", it.m && motionClass[it.m])}
                style={{ animationDelay: it.d ? `${it.d}s` : undefined, width: it.e === "roots" ? `${it.s}cqw` : undefined }}
              >
                {it.e === "roots" ? <Roots /> : <Emoji e={it.e!} size={`${it.s ?? 10}cqw`} className="drop-shadow-[0_0.6cqw_0.5cqw_rgb(0_0_0/0.18)]" />}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
