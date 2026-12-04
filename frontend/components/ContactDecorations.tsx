import { cx } from "./ui";

/**
 * Playful floating contact illustrations behind the Contact section:
 * - Hanging coiled-cord telephone handset (top-left)
 * - Paper airplane with dashed loop trail & rocket shadow (top-right)
 * - Dual-color directional street signpost (bottom-left)
 * - Floating chat bubble & stamped postcard (bottom-right)
 */
export function ContactDecorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
      {/* 1. Top-Left: Hanging Coiled-Cord Telephone Handset */}
      <div className="absolute -top-2 left-4 hidden opacity-90 sm:left-8 md:block lg:left-12 xl:left-16">
        <div className="origin-top motion-safe:animate-[float_6.5s_ease-in-out_infinite] calm:animate-none">
          <svg width="150" height="260" viewBox="0 0 150 260" fill="none" className="drop-shadow-[0_14px_24px_rgba(18,45,95,0.2)]">
            {/* Coiled cord from top */}
            <path
              d="M68 0 C 82 8, 54 16, 68 24 C 82 32, 54 40, 68 48 C 82 56, 54 64, 68 72 C 82 80, 54 88, 68 96"
              stroke="#1b3b3f"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Glossy cobalt-blue handset */}
            <g transform="translate(18, 92) rotate(-8)">
              <path
                d="M52 10 C 34 10, 22 24, 22 44 C 22 66, 26 98, 34 122 C 40 140, 56 146, 68 140 C 78 135, 76 118, 68 110 C 62 104, 58 96, 56 80 C 54 64, 56 54, 64 46 C 72 38, 74 22, 66 14 C 62 11, 57 10, 52 10 Z"
                fill="url(#phone-blue)"
              />
              {/* Earpiece & mouthpiece speaker holes */}
              <circle cx="64" cy="28" r="10" fill="#0f2c7a" opacity="0.35" />
              <circle cx="66" cy="124" r="10" fill="#0f2c7a" opacity="0.35" />
              {/* Gloss highlight */}
              <path d="M32 38 C 30 62, 32 92, 38 114" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
            </g>
            {/* Sound-wave burst lines */}
            <g stroke="#1b3b3f" strokeWidth="3" strokeLinecap="round" opacity="0.7">
              <line x1="98" y1="194" x2="110" y2="188" />
              <line x1="103" y1="208" x2="117" y2="207" />
              <line x1="99" y1="222" x2="111" y2="228" />
              <line x1="90" y1="232" x2="98" y2="243" />
            </g>
            {/* Tiny tilted "Hello!" badge */}
            <g transform="translate(88, 152) rotate(-7)">
              <rect width="52" height="24" rx="5" fill="#1d4ed8" />
              <text x="26" y="16" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="sans-serif">
                Hello!
              </text>
            </g>
            <defs>
              <linearGradient id="phone-blue" x1="22" y1="10" x2="76" y2="144" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* 2. Top-Right: Paper Airplane with Dashed Loop Trail & Rocket Shadow */}
      <div className="absolute top-12 right-4 hidden opacity-90 sm:right-10 md:block lg:right-14 xl:right-20">
        <div className="motion-safe:animate-[float_7.5s_ease-in-out_infinite_0.6s] calm:animate-none">
          <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
            {/* Dashed loop-de-loop trail */}
            <path
              d="M 10 165 C 48 158, 66 125, 50 108 C 36 94, 18 112, 34 126 C 52 142, 92 124, 118 88"
              stroke="#2563eb"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
            {/* Soft rocket shadow */}
            <g transform="translate(96, 108) rotate(36)" opacity="0.2">
              <path d="M22 0 C32 16, 32 40, 22 54 C12 40, 12 16, 22 0 Z" fill="#1e3a8a" />
              <path d="M12 32 L2 46 L14 44 Z" fill="#1e3a8a" />
              <path d="M32 32 L42 46 L30 44 Z" fill="#1e3a8a" />
            </g>
            {/* Crisp Blue Paper Airplane */}
            <g transform="translate(108, 22) rotate(12)" className="drop-shadow-[0_12px_20px_rgba(37,99,235,0.28)]">
              <polygon points="78,0 0,34 28,46" fill="#3b82f6" />
              <polygon points="78,0 28,46 42,66" fill="#1d4ed8" />
              <polygon points="78,0 42,66 72,50" fill="#2563eb" />
            </g>
          </svg>
        </div>
      </div>

      {/* 3. Bottom-Left: Dual-Color Street Signpost */}
      <div className="absolute bottom-0 left-3 hidden opacity-95 lg:block xl:left-10">
        <div className="motion-safe:animate-[float_8s_ease-in-out_infinite_1s] calm:animate-none">
          <svg width="210" height="220" viewBox="0 0 210 220" fill="none" className="drop-shadow-[0_16px_26px_rgba(15,23,42,0.16)]">
            {/* Metallic pole */}
            <rect x="98" y="28" width="12" height="192" rx="4" fill="url(#pole-grad)" />
            {/* Top Blue Sign pointing right */}
            <g transform="translate(18, 30) rotate(5)">
              <rect width="174" height="44" rx="8" fill="#2563eb" />
              <text x="16" y="21" fill="#ffffff" fontSize="10" fontWeight="800" fontFamily="sans-serif">
                HOPE BRIDGE
              </text>
              <text x="16" y="34" fill="#dbeafe" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">
                Apps &amp; Demos
              </text>
              <path d="M138 22 H158 M152 16 L158 22 L152 28" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* Bottom Coral-Red Sign pointing left */}
            <g transform="translate(16, 92) rotate(-4)">
              <rect width="174" height="44" rx="8" fill="#ef4444" />
              <path d="M36 22 H16 M22 16 L16 22 L22 28" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <text x="54" y="21" fill="#ffffff" fontSize="10" fontWeight="800" fontFamily="sans-serif">
                SAY HELLO
              </text>
              <text x="54" y="34" fill="#fee2e2" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">
                24h Support
              </text>
            </g>
            {/* Pole clamp brackets */}
            <rect x="94" y="72" width="20" height="12" rx="2" fill="#cbd5e1" />
            <rect x="94" y="132" width="20" height="12" rx="2" fill="#cbd5e1" />
            <defs>
              <linearGradient id="pole-grad" x1="98" y1="0" x2="110" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* 4. Bottom-Right: Playful Chat Bubble & Stamped Postcard (custom addition) */}
      <div className="absolute right-4 bottom-8 hidden opacity-95 lg:block xl:right-12">
        <div className="motion-safe:animate-[float_7s_ease-in-out_infinite_0.4s] calm:animate-none">
          <svg width="185" height="175" viewBox="0 0 185 175" fill="none" className="drop-shadow-[0_14px_24px_rgba(15,23,42,0.14)]">
            {/* Stamped postcard */}
            <g transform="translate(26, 56) rotate(8)">
              <rect width="128" height="84" rx="12" fill="#ffffff" stroke="#ede4d4" strokeWidth="2" />
              {/* Stamp */}
              <rect x="92" y="12" width="24" height="28" rx="4" fill="#ffe11d" />
              <path d="M104 20 L106 25 L111 25 L107 28 L108.5 33 L104 30 L99.5 33 L101 28 L97 25 L102 25 Z" fill="#1b3b3f" />
              {/* Postcard lines */}
              <line x1="16" y1="30" x2="72" y2="30" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
              <line x1="16" y1="44" x2="62" y2="44" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
              <line x1="16" y1="58" x2="84" y2="58" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
            </g>
            {/* Floating Mint Chat Bubble */}
            <g transform="translate(8, 12) rotate(-6)">
              <rect width="92" height="38" rx="19" fill="#18a57b" />
              <path d="M26 36 L20 46 L36 37 Z" fill="#18a57b" />
              <text x="46" y="24" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="sans-serif">
                Let&apos;s Talk!
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Subtle corner sparkles */}
      <span className={cx("absolute top-28 left-1/4 size-3 rounded-full bg-gold/60 motion-safe:animate-pulse calm:animate-none")} />
      <span className={cx("absolute right-1/4 bottom-16 size-2.5 rounded-full bg-brand/40 motion-safe:animate-pulse calm:animate-none")} />
    </div>
  );
}
