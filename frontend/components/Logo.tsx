/** The Hope Bridge mark: four friends on a bridge reaching for a star, with a friendly robot underneath. Pure SVG, crisp at any size. */
import { useId } from "react";

export function LogoMark({ className = "h-10 w-auto" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 927 490"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 drop-shadow-[0_4px_10px_rgb(10_45_80/0.28)] ${className}`}
    >
<defs>
    <linearGradient id={`${uid}-arch`} x1="10" y1="0" x2="915" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#8b5cf6"/><stop offset="0.38" stopColor="#ff6b4a"/><stop offset="1" stopColor="#ffa05c"/>
    </linearGradient>
    <linearGradient id={`${uid}-archTop`} x1="0" y1="235" x2="0" y2="470" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#fff" stopOpacity="0.35"/><stop offset="0.5" stopColor="#fff" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${uid}-pillar`} x1="0" x2="1"><stop offset="0" stopColor="#ff8a5c"/><stop offset="1" stopColor="#e5502f"/></linearGradient>
    <linearGradient id={`${uid}-p1`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a98bff"/><stop offset="1" stopColor="#7547e8"/></linearGradient>
    <linearGradient id={`${uid}-p2`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb0c9"/><stop offset="1" stopColor="#ff7aa3"/></linearGradient>
    <linearGradient id={`${uid}-p3`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe45e"/><stop offset="1" stopColor="#ffbb1f"/></linearGradient>
    <linearGradient id={`${uid}-p4`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4de3c3"/><stop offset="1" stopColor="#12ad8c"/></linearGradient>
    <linearGradient id={`${uid}-star`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff07a"/><stop offset="1" stopColor="#ffb81a"/></linearGradient>
    <linearGradient id={`${uid}-bot`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#dfe9ff"/></linearGradient>
  </defs>

  {/* ground shadow */}
  <ellipse cx="463" cy="470" rx="380" ry="13" fill="#0b2a4a" opacity="0.14"/>

  {/* pillars */}
  <rect x="226" y="320" width="44" height="140" rx="6" fill={`url(#${uid}-pillar)`}/>
  <rect x="660" y="320" width="44" height="140" rx="6" fill={`url(#${uid}-pillar)`}/>

  {/* people (behind the arch crest) */}
  <g strokeLinecap="round" strokeLinejoin="round">
    {/* P1 violet */}
    <path d="M186 312c-8-52 6-100 48-100s58 48 50 96z" fill={`url(#${uid}-p1)`}/>
    <path d="M206 240L142 300M270 236L356 204" stroke={`url(#${uid}-p1)`} strokeWidth="24" fill="none"/>
    <circle cx="234" cy="166" r="42" fill={`url(#${uid}-p1)`}/>
    {/* P2 pink */}
    <path d="M336 274c-8-52 6-100 44-100s56 48 52 96z" fill={`url(#${uid}-p2)`}/>
    <path d="M356 214L318 226M424 204L486 190" stroke={`url(#${uid}-p2)`} strokeWidth="24" fill="none"/>
    <circle cx="380" cy="124" r="42" fill={`url(#${uid}-p2)`}/>
    {/* P3 gold */}
    <path d="M462 262c-8-52 8-104 64-104s70 52 62 104z" fill={`url(#${uid}-p3)`}/>
    <path d="M488 196L452 206M566 192L630 208" stroke={`url(#${uid}-p3)`} strokeWidth="24" fill="none"/>
    {/* P4 mint */}
    <path d="M628 292c-6-52 8-100 52-100s52 48 46 96z" fill={`url(#${uid}-p4)`}/>
    <path d="M636 218L592 198M718 218L776 296" stroke={`url(#${uid}-p4)`} strokeWidth="24" fill="none"/>
    <circle cx="680" cy="148" r="42" fill={`url(#${uid}-p4)`}/>
  </g>

  {/* star + rays */}
  <path d="M525 46l17.5 36 39.5 5.5-28.800 28 7 39.500L525 136l-35.200 19 7-39.500-28.800-28 39.500-5.500z" transform="translate(0 -6)" fill={`url(#${uid}-star)`} stroke="#ffcf3d" strokeWidth="6" strokeLinejoin="round"/>
  <g stroke="#ffd84a" strokeWidth="10" strokeLinecap="round">
    <path d="M452 22l16 24M525 8v22M598 24l-14 24M418 60l26 10M634 64l-26 10"/>
  </g>

  {/* arch */}
  <path d="M8 462C92 330 272 236 460 236C650 236 836 332 918 468L852 474C800 392 650 306 460 306C272 306 124 392 66 468z" fill={`url(#${uid}-arch)`}/>
  <path d="M8 462C92 330 272 236 460 236C650 236 836 332 918 468L852 474C800 392 650 306 460 306C272 306 124 392 66 468z" fill={`url(#${uid}-archTop)`}/>

  {/* robot */}
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M402 392C372 372 352 356 336 338" stroke="#fff" strokeWidth="22" fill="none"/>
    <path d="M544 392C574 372 594 356 612 334" stroke="#fff" strokeWidth="22" fill="none"/>
    <circle cx="328" cy="338" r="19" fill="#4de3c3"/>
    <circle cx="618" cy="330" r="19" fill="#4de3c3"/>
    <path d="M410 392h126c8 22 10 44 8 64H402c-2-20 0-42 8-64z" fill={`url(#${uid}-bot)`}/>
    <path d="M472 458c-14-10-24-20-24-30a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 10-10 20-24 30z" transform="translate(0 -6)" fill="#ff6b4a"/>
    <rect x="378" y="290" width="190" height="118" rx="52" fill={`url(#${uid}-bot)`}/>
    <rect x="360" y="326" width="22" height="44" rx="11" fill="#4de3c3"/>
    <rect x="564" y="326" width="22" height="44" rx="11" fill="#4de3c3"/>
    <rect x="398" y="306" width="150" height="86" rx="36" fill="#0f3b40"/>
    <path d="M428 342q16 -16 32 0M488 342q16 -16 32 0" stroke="#fff" strokeWidth="7" fill="none"/>
    <path d="M458 360q15 16 30 0" stroke="#fff" strokeWidth="7" fill="none"/>
  </g>

    </svg>
  );
}
