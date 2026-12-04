"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, Copy, Mail, RotateCcw, Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { cx } from "./ui";

function DropText({
  text,
  accentStart = Infinity,
  baseDelay = 120,
}: {
  text: string;
  accentStart?: number;
  baseDelay?: number;
}) {
  return (
    <>
      {Array.from(text).map((char, i) => (
        <span
          key={`${i}-${char}`}
          style={{ animationDelay: `${baseDelay + i * 32}ms` }}
          className={cx(
            "inline-block motion-safe:animate-drop-in calm:animate-none",
            i >= accentStart && "text-[#ffe11d]"
          )}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </>
  );
}

/**
 * Interactive animated envelope that opens on scroll and reveals two cards side-by-side:
 * the ContactForm card (left) and the warm orange Direct Contact details card (right).
 * On form submit, the cards tuck inside, the envelope closes, and a thank-you message appears.
 */
export function ContactEnvelope() {
  const [opened, setOpened] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (document.documentElement.dataset.calm === "true") {
      setOpened(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !submitted) {
          setOpened(true);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [submitted]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const handleFormSubmitted = () => {
    setSubmitted(true);
    setOpened(false);
  };

  const handleReopen = () => {
    setSubmitted(false);
    setOpened(true);
  };

  return (
    <div
      ref={ref}
      className={cx(
        "relative mx-auto w-full max-w-[1080px] transition-[padding] duration-700 calm:transition-none",
        opened ? "pt-20 sm:pt-28" : "pt-2 sm:pt-4"
      )}
    >
      {/* Subtle floating sparkle */}
      <Sparkles
        size={18}
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute top-4 right-8 text-gold transition-all duration-700",
          opened ? "scale-100 opacity-100" : "scale-50 opacity-0"
        )}
      />

      {/* Wide Realistic Envelope Wrapper */}
      <div className="relative mx-auto w-full px-5 pb-14 sm:px-10 sm:pb-20">
        {/* Back inside of envelope + full-width taller open triangular top flap (Deep Teal theme) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 bottom-0 rounded-b-[30px] border-x border-b border-[#3a6b70]/60 bg-linear-to-b from-[#163135] via-[#1b3b3f] to-[#22484d] shadow-[0_28px_60px_-14px_rgb(18_42_46/0.45)] sm:top-8 sm:rounded-b-[34px]"
        >
          <div className="absolute inset-0 rounded-b-[30px] bg-grain opacity-[0.07] sm:rounded-b-[34px]" />
          <svg
            viewBox="0 0 1000 180"
            preserveAspectRatio="none"
            className={cx(
              "absolute -top-[149px] inset-x-0 h-[150px] w-full origin-bottom drop-shadow-[0_-6px_14px_rgba(18,42,46,0.2)] transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:-top-[199px] sm:h-[200px] calm:transition-none",
              opened ? "scale-y-100" : "scale-y-0"
            )}
          >
            <defs>
              <linearGradient id="env-flap-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#275359" />
                <stop offset="100%" stopColor="#1b3b3f" />
              </linearGradient>
            </defs>
            <path
              d="M 0 180 L 470 12 Q 500 -4 530 12 L 1000 180 Z"
              fill="url(#env-flap-grad)"
              stroke="#457e84"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Two Realistic Stationery Cards rising side-by-side inside the envelope (50/50 so seal sits at exact center) */}
        <div
          className={cx(
            "relative z-20 grid items-center gap-4 lg:grid-cols-2 lg:gap-6",
            !opened && "pointer-events-none"
          )}
        >
          {/* Left Card: Contact Form */}
          <div
            className={cx(
              "transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] calm:transition-none",
              opened ? "-translate-y-3 opacity-100 sm:-translate-y-4 lg:-rotate-[0.7deg]" : "translate-y-8 opacity-0"
            )}
          >
            <ContactForm onSubmitted={handleFormSubmitted} />
          </div>

          {/* Right Card: Compact Mint-Emerald Direct Details Card (matches site palette) */}
          <div
            style={{ transitionDelay: opened ? "120ms" : "0ms" }}
            className={cx(
              "relative overflow-hidden rounded-[26px] border border-[#7de3bd]/50 bg-linear-to-br from-[#24be8d] via-[#18a57b] to-[#118763] p-5 text-white shadow-[0_20px_46px_-12px_rgb(17_135_99/0.42),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:p-6 calm:transition-none",
              opened ? "-translate-y-2 opacity-100 sm:-translate-y-3 lg:rotate-[1.1deg]" : "translate-y-10 opacity-0"
            )}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-[0.07]" />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white backdrop-blur-xs">
              <span className="size-2 rounded-full bg-[#ffe11d] motion-safe:animate-pulse calm:animate-none" />
              Direct Details
            </span>

            <h3 className="relative mt-3.5 font-display text-2xl leading-tight text-white">
              Let&apos;s build something gentle together.
            </h3>

            <p className="relative mt-2 text-xs leading-relaxed font-semibold text-white/90 sm:text-sm">
              Parents, teachers, therapists, and schools — reach out for early access or live walkthroughs.
            </p>

            <div className="relative mt-4 rounded-2xl border border-white/20 bg-white/15 p-3.5 backdrop-blur-xs">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-white/80">Email us directly</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-0.5 block text-sm font-extrabold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white [overflow-wrap:anywhere] sm:text-base"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#1b3b3f] shadow-xs transition hover:scale-105 active:scale-95"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied ? "Copied!" : "Copy email"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Smooth SVG Front Envelope Pocket (Deep Teal theme with curved V-dip) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 130"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[92px] w-full drop-shadow-[0_-8px_18px_rgba(12,30,33,0.28)] sm:h-[114px]"
        >
          <defs>
            <linearGradient id="env-pocket-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#28565c" />
              <stop offset="55%" stopColor="#1f454a" />
              <stop offset="100%" stopColor="#163236" />
            </linearGradient>
          </defs>
          <path
            d="M 0 12 Q 240 62 478 86 Q 500 89 522 86 Q 760 62 1000 12 L 1000 96 Q 1000 130 966 130 L 34 130 Q 0 130 0 96 Z"
            fill="url(#env-pocket-grad)"
            stroke="#4d898f"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
        </svg>

        {/* Closed Envelope Thank-You Overlay with staggered drop-from-top animation */}
        {!opened && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-x-6 top-14 bottom-24 z-30 flex flex-col items-center justify-center text-center text-white sm:inset-x-12"
          >
            <span
              style={{ animationDelay: "60ms" }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#ffe11d] shadow-xs backdrop-blur-xs motion-safe:animate-drop-in calm:animate-none"
            >
              <CheckCircle2 size={15} strokeWidth={2.5} aria-hidden="true" />
              <span>{submitted ? "Message Sealed" : "Invitation Ready"}</span>
            </span>

            <h3 className="font-display text-4xl leading-[1.05] tracking-[0.02em] text-white drop-shadow-[0_6px_18px_rgba(120,25,5,0.28)] sm:text-5xl">
              {submitted ? (
                <DropText text="Thanks for reaching out!" accentStart={11} baseDelay={120} />
              ) : (
                <DropText text="Tap the seal to open" accentStart={16} baseDelay={120} />
              )}
            </h3>

            <p
              style={{ animationDelay: "820ms" }}
              className="mt-3 max-w-[460px] text-sm font-bold leading-relaxed text-white/92 motion-safe:animate-drop-in calm:animate-none sm:text-base"
            >
              {submitted
                ? "Your message is sealed and ready in your email app. We usually reply within 24 hours."
                : "Click the golden seal below to open the contact cards."}
            </p>

            <button
              type="button"
              onClick={handleReopen}
              style={{ animationDelay: "960ms" }}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#1b3b3f] shadow-[0_12px_28px_-6px_rgba(90,25,5,0.38)] transition hover:-translate-y-0.5 hover:scale-105 active:scale-95 motion-safe:animate-drop-in calm:animate-none"
            >
              <RotateCcw size={15} strokeWidth={2.4} aria-hidden="true" />
              <span>{submitted ? "Send another message" : "Open envelope"}</span>
            </button>
          </div>
        )}

        {/* Embossed Golden Wax Seal */}
        <button
          type="button"
          onClick={() => (opened ? setOpened(false) : handleReopen())}
          title={opened ? "Close envelope" : "Open envelope"}
          aria-label={opened ? "Close envelope" : "Open envelope"}
          className="absolute bottom-2 left-1/2 z-40 grid size-12 -translate-x-1/2 cursor-pointer place-items-center rounded-full border-2 border-[#fff3a8]/90 bg-linear-to-br from-[#ffe875] via-[#f2b84b] to-[#c98314] text-[#5e3b00] ring-4 ring-[#d48f1c]/25 shadow-[0_8px_18px_-4px_rgb(94_59_0/0.5),inset_0_2px_4px_rgba(255,255,255,0.7)] transition-transform duration-300 hover:scale-110 active:scale-95 sm:bottom-2.5 sm:size-13"
        >
          <Mail size={19} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
