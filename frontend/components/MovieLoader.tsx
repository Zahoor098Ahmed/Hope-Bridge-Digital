"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BookOpen, Brain, GraduationCap, Languages, MessageCircle, Mic, Puzzle, Sprout, Target, type LucideIcon } from "lucide-react";

/**
 * A kids-movie opening: theatre curtains, a film-leader countdown (3, 2, 1), a rainbow bridge that
 * builds itself while a little rocket rides across it, then "Action!" and the curtains open.
 * Pure CSS timeline (~3.9s). Plays on every full page load or refresh (not on in-site navigation); hidden in calm mode, with reduced
 * motion, and on shop and admin pages. Tap anywhere to skip.
 */

// Flat cartoon rainbow: five bold bands with ink outlines, and fluffy outlined clouds at the feet.
const BANDS = ["#ea2b2b", "#ffd000", "#76c442", "#0b9bd8", "#b8a2d4"];
const PUFFS: [number, number, number][] = [[-46, 4, 20], [-18, -10, 27], [18, -8, 25], [46, 4, 20], [0, 8, 24]];
const Cloud = ({ x }: { x: number }) => (
  <g className="hbl-cloud" transform={`translate(${x} 140)`}>
    {PUFFS.map(([cx, cy, r], i) => <circle key={"o" + i} cx={cx} cy={cy} r={r} fill="#10201f" stroke="#10201f" strokeWidth="6" />)}
    {PUFFS.map(([cx, cy, r], i) => <circle key={"f" + i} cx={cx} cy={cy} r={r} fill="#f7fbff" />)}
  </g>
);
// Real icons for what the apps do: communication, learning, focus, speech, play, Arabic, growth.
const FLOATERS: { I: LucideIcon; t: string; c: string; x: string; y: string; d: string }[] = [
  { I: MessageCircle, t: "Communicate", c: "#b3fbff", x: "7%", y: "17%", d: "0s" },
  { I: BookOpen, t: "Learn", c: "#fdeeb4", x: "84%", y: "17%", d: "-.6s" },
  { I: Target, t: "Focus", c: "#e4deff", x: "5%", y: "47%", d: "-1.2s" },
  { I: Mic, t: "Speech", c: "#fde1f8", x: "88%", y: "46%", d: "-.3s" },
  { I: Puzzle, t: "Play", c: "#7dffd0", x: "10%", y: "73%", d: "-.9s" },
  { I: Languages, t: "Arabic", c: "#ffdcc7", x: "82%", y: "73%", d: "-1.5s" },
  { I: Brain, t: "Think", c: "#fde1f8", x: "27%", y: "11%", d: "-.7s" },
  { I: Sprout, t: "Grow", c: "#d3f8e6", x: "68%", y: "11%", d: "-1.1s" },
];

function skipsIntro(path: string | null) {
  return path === "/shop" || path?.startsWith("/shop/") || path?.startsWith("/admin");
}

export function MovieLoader() {
  const path = usePathname();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const mark = () => { root.dataset.loaded = "1"; };
    const skip = root.dataset.calm === "true" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || skipsIntro(location.pathname);
    if (skip) {
      mark();
      setGone(true);
      return;
    }
    // The hero entrance is timed in CSS (--hero-t). Once the loader is gone, later visits to the home page start it at once.
    const t2 = setTimeout(() => { mark(); setGone(true); }, 4600);
    return () => clearTimeout(t2);
  }, []);

  const skipNow = () => { document.documentElement.dataset.loaded = "1"; setGone(true); };

  if (gone || skipsIntro(path)) return null;

  return (
    <div className="hbl" role="status" aria-label="Loading Hope Bridge" onClick={skipNow}>
      <style>{CSS}</style>
      <div className="hbl-sky" />
      <div className="hbl-dots" />

      {/* curtains are the backdrop; they open at the end */}
      <div className="hbl-curtain l"><i /></div>
      <div className="hbl-curtain r"><i /></div>
      <div className="hbl-valance" />

      {FLOATERS.map(({ I, t, c, x, y, d }) => (
        <span key={t} className="hbl-float" style={{ left: x, top: y, animationDelay: `${d},2.9s` }}>
          <span className="hbl-tile" style={{ background: c }}><I strokeWidth={2.2} /></span>
          <em>{t}</em>
        </span>
      ))}

      <div className="hbl-stage">
        {/* film leader */}
        <div className="hbl-leader">
          <span className="hbl-sweep" />
          <span className="hbl-ring" />
          <span className="hbl-cross h" />
          <span className="hbl-cross v" />
          {["3", "2", "1"].map((n, i) => (
            <b key={n} className="hbl-num" style={{ animationDelay: `${(0.15 + i * 0.6) * 1.15}s` }}>{n}</b>
          ))}
          <b className="hbl-action">Action!</b>
        </div>

        {/* rainbow bridge that builds itself */}
        <div className="hbl-bw"><svg className="hbl-bridge" viewBox="0 0 520 150" aria-hidden="true">
          {BANDS.map((c, i) => {
            const rx = 206.5 - i * 17, ry = 106.5 - i * 17;
            const d = `M${260 - rx} 148A${rx} ${ry} 0 0 1 ${260 + rx} 148`;
            const st = { animationDelay: `${(0.1 + i * 0.12) * 1.15}s` };
            return (
              <g key={c}>
                <path d={d} pathLength={1} stroke="#10201f" className="hbl-bk" style={st} />
                <path d={d} pathLength={1} stroke={c} className="hbl-bc" style={st} />
              </g>
            );
          })}
          <Cloud x={88} /><Cloud x={432} />
        </svg>
        <span className="hbl-rider"><span className="hbl-tile hbl-mini"><GraduationCap strokeWidth={2.2} /></span></span></div>

        <p className="hbl-title" aria-hidden="true">
          {"Hope Bridge".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: `${(0.5 + i * 0.07) * 1.15}s` }}>{c === " " ? " " : c}</span>
          ))}
        </p>
        <p className="hbl-sub">Learning, speech and focus tools for every child</p>
      </div>

      <button type="button" className="hbl-skip" onClick={skipNow}>Skip</button>
    </div>
  );
}

const CSS = `
.hbl{position:fixed;inset:0;z-index:200;overflow:hidden;font-family:var(--font-lilita),system-ui,sans-serif;animation:hbl-out 0.52s ease 3.86s forwards;cursor:pointer}
html[data-calm="true"] .hbl{display:none}
@media (prefers-reduced-motion:reduce){.hbl{display:none}}
.hbl-sky{position:absolute;inset:0;background:radial-gradient(circle at 50% 38%,#fff6c9 0,#fde1f8 45%,#b3fbff 100%)}
.hbl-dots{position:absolute;inset:0;background:radial-gradient(circle,rgba(16,32,31,.09) 1.6px,transparent 1.8px);background-size:26px 26px}
.hbl-float{position:absolute;animation-name:hbl-bob,hbl-fadeout;animation-duration:2.76s,0.46s;animation-delay:0s,2.87s;animation-fill-mode:none,forwards;animation-iteration-count:infinite,1;animation-timing-function:ease-in-out,ease;filter:drop-shadow(0 6px 0 rgba(16,32,31,.18))}
.hbl-stage{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:14px;text-align:center;animation:hbl-stage 3.33s ease both}
.hbl-leader{position:relative;width:min(56vw,34vh,250px);aspect-ratio:1;border-radius:50%;background:#fffdf5;border:5px solid #10201f;box-shadow:7px 7px 0 #10201f;display:grid;place-items:center;overflow:hidden;animation:hbl-leader 3.79s ease both}
.hbl-sweep{position:absolute;inset:0;background:conic-gradient(from 0deg,rgba(255,107,74,.55),rgba(255,107,74,0) 75%);animation:hbl-spin 0.69s linear 0.18s 3 both;border-radius:50%}
.hbl-ring{position:absolute;inset:14%;border-radius:50%;border:4px solid #10201f}
.hbl-cross{position:absolute;background:#10201f;opacity:.85}
.hbl-cross.h{left:0;right:0;top:50%;height:3px}.hbl-cross.v{top:0;bottom:0;left:50%;width:3px}
.hbl-num{position:absolute;font-size:clamp(60px,min(17vw,13vh),150px);line-height:1;color:#10201f;opacity:0;-webkit-text-stroke:0;text-shadow:5px 5px 0 #ffe45e;animation:hbl-num 0.69s cubic-bezier(.2,1.4,.4,1) both}
.hbl-action{position:absolute;font-size:clamp(34px,7vw,58px);color:#ff6b4a;opacity:0;text-shadow:3px 3px 0 #10201f;animation:hbl-action 0.8s cubic-bezier(.2,1.6,.4,1) 2.24s both;transform:rotate(-6deg)}
.hbl-bw{position:relative;width:520px;height:150px;margin-top:-6px}
@media(max-width:560px){.hbl-bw{transform:scale(.62);margin:-28px 0}}
.hbl-bridge{width:520px;height:150px;overflow:visible}
.hbl-cloud{animation:hbl-fadein 0.41s ease 0.95s both}
.hbl-bk,.hbl-bc{fill:none;stroke-linecap:butt;stroke-dasharray:1;stroke-dashoffset:1;animation:hbl-draw 1.03s cubic-bezier(.5,0,.2,1) both}
.hbl-bk{stroke-width:22}.hbl-bc{stroke-width:16}
.hbl-float{display:grid;justify-items:center;gap:6px}
.hbl-tile{display:grid;place-items:center;width:clamp(54px,8vw,84px);aspect-ratio:1;border:3px solid #10201f;border-radius:22%;box-shadow:4px 4px 0 #10201f;color:#10201f}
.hbl-tile svg{width:55%;height:55%}
.hbl-float em{font:800 clamp(11px,1.5vw,14px)/1 var(--font-nunito),sans-serif;font-style:normal;color:#fff;text-shadow:1px 1px 0 #10201f;letter-spacing:.04em}
.hbl-mini{width:44px;background:#ffe45e;border-radius:14px;box-shadow:3px 3px 0 #10201f;border-width:2.5px}
.hbl-rider{position:absolute;left:-22px;top:-30px;offset-path:path("M54 148A206 106 0 0 1 466 148");offset-rotate:0deg;animation:hbl-ride 1.84s cubic-bezier(.45,0,.3,1) 0.8s both;opacity:0}
.hbl-title{display:flex;font-size:clamp(40px,9vw,72px);line-height:1;color:#fff;text-shadow:4px 4px 0 #10201f}
.hbl-title span{display:inline-block;opacity:0;animation:hbl-pop 0.57s cubic-bezier(.2,1.7,.4,1) both}
.hbl-sub{font-family:var(--font-nunito),system-ui,sans-serif;font-weight:800;color:#fff;text-shadow:1px 1px 0 #10201f;font-size:clamp(13px,2.4vw,16px);letter-spacing:.04em;animation:hbl-fadein 0.46s ease 1.15s both}
.hbl-curtain{position:absolute;top:0;bottom:0;width:51%;background:repeating-linear-gradient(90deg,#d9402a 0 38px,#ff6b4a 38px 62px,#c23722 62px 76px);box-shadow:inset -18px 0 30px rgba(0,0,0,.28),0 0 40px rgba(0,0,0,.35);animation:hbl-open 1.09s cubic-bezier(.7,0,.2,1) 2.87s forwards}
.hbl-curtain.l{left:0;transform-origin:left;animation-name:hbl-openl}.hbl-curtain.r{right:0;transform-origin:right;animation-name:hbl-openr;box-shadow:inset 18px 0 30px rgba(0,0,0,.28),0 0 40px rgba(0,0,0,.35)}
.hbl-curtain i{position:absolute;left:0;right:0;bottom:0;height:26px;background:radial-gradient(circle at 20px 0,transparent 18px,#a82d1b 19px) 0 0/40px 26px repeat-x;opacity:.0}
.hbl-valance{position:absolute;left:0;right:0;top:0;height:46px;background:linear-gradient(#ffe45e,#f0b429);border-bottom:4px solid #10201f;box-shadow:0 6px 0 rgba(16,32,31,.25);animation:hbl-fadeout 0.34s ease 3.68s forwards}
.hbl-skip{position:absolute;right:16px;bottom:16px;z-index:3;border:2px solid #10201f;background:#fff;border-radius:99px;padding:6px 16px;font:800 13px var(--font-nunito),sans-serif;box-shadow:2px 2px 0 #10201f;animation:hbl-fadeout 0.34s ease 3.68s forwards}
@keyframes hbl-out{to{opacity:0;visibility:hidden}}
@keyframes hbl-bob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-16px) rotate(6deg)}}
@keyframes hbl-spin{to{transform:rotate(360deg)}}
@keyframes hbl-num{0%{opacity:0;transform:scale(2.2) rotate(-12deg)}25%{opacity:1;transform:scale(1) rotate(0)}85%{opacity:1;transform:scale(.95)}100%{opacity:0;transform:scale(.4) rotate(10deg)}}
@keyframes hbl-action{0%{opacity:0;transform:scale(.2) rotate(-30deg)}100%{opacity:1;transform:scale(1) rotate(-6deg)}}
@keyframes hbl-leader{0%{transform:scale(.3) rotate(-90deg);opacity:0}12%{transform:scale(1) rotate(0);opacity:1}84%{transform:scale(1)}100%{transform:scale(1.12)}}
@keyframes hbl-draw{to{stroke-dashoffset:0}}
@keyframes hbl-ride{0%{offset-distance:0;opacity:1}100%{offset-distance:100%;opacity:1}}
@keyframes hbl-pop{0%{opacity:0;transform:translateY(40px) scale(.2) rotate(-20deg)}100%{opacity:1;transform:none}}
@keyframes hbl-fadein{from{opacity:0}to{opacity:1}}
@keyframes hbl-fadeout{to{opacity:0}}
@keyframes hbl-stage{0%,80%{opacity:1;transform:none}100%{opacity:0;transform:scale(1.15)}}
@keyframes hbl-openl{to{transform:translateX(-102%) skewX(-4deg)}}
@keyframes hbl-openr{to{transform:translateX(102%) skewX(4deg)}}
`;
