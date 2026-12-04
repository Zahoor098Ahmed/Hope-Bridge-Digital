"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Send, Sparkles, Stethoscope, School, Users, Building2 } from "lucide-react";
import { apps } from "@/lib/apps";
import { site } from "@/lib/site";
import { buttonClass, cx } from "./ui";

const inputClass =
  "min-h-10.5 w-full min-w-0 rounded-xl border-2 border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink outline-none transition-all duration-200 placeholder:font-medium placeholder:text-muted/70 focus:border-brand focus:bg-surface focus:ring-4 focus:ring-brand/15";

const roles = [
  { label: "Parent", icon: Users },
  { label: "Teacher", icon: School },
  { label: "Therapist", icon: Stethoscope },
  { label: "School or clinic", icon: Building2 },
  { label: "Other", icon: Sparkles },
] as const;

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-2">
      <label htmlFor={id} className="text-sm font-extrabold tracking-tight text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

export function ContactForm({ onSubmitted }: { onSubmitted?: () => void }) {
  const [role, setRole] = useState<string>("Parent");
  const [selectedApp, setSelectedApp] = useState<string>("All apps");
  const [sent, setSent] = useState(false);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [viaEmail, setViaEmail] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: d.get("name"), email: d.get("email"), message: d.get("message"),
          website: d.get("website"), role, app: selectedApp,
        }),
      });
      if (res.status === 400 || res.status === 429) {
        setError((await res.json()).error ?? "Please check the form and try again.");
        return;
      }
      if (!res.ok) throw new Error("server");
      setSent(true);
      onSubmitted?.();
    } catch {
      // Server unavailable: fall back to the visitor's email app so the message is never lost.
      const subject = `[${selectedApp}] Message from ${d.get("name")} (${role})`;
      const bodyText = `${d.get("message")}\n\n— ${d.get("name")}\n${d.get("email")}\n${role}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      setViaEmail(true);
      setSent(true);
      onSubmitted?.();
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative grid gap-4 overflow-hidden rounded-[26px] border border-line bg-surface p-5 shadow-[0_18px_42px_-12px_rgb(15_23_42/0.22),0_2px_6px_rgb(15_23_42/0.06)] sm:p-6"
    >
      {/* Subtle decorative corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-44 rounded-full bg-brand/8 blur-3xl"
      />

      {/* Interactive Role Pills */}
      <div className="grid gap-2">
        <span className="text-xs font-extrabold tracking-tight text-ink sm:text-sm">I am a…</span>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Your role">
          {roles.map(({ label, icon: Icon }) => {
            const active = role === label;
            return (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setRole(label)}
                className={cx(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-extrabold transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-95",
                  active
                    ? "scale-[1.03] border-ink bg-ink text-bg shadow-soft"
                    : "border-line bg-bg text-ink-soft hover:border-ink/25 hover:bg-bg-alt hover:text-ink"
                )}
              >
                <Icon size={13} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field id="name" label="Your name">
          <input id="name" name="name" required autoComplete="name" placeholder="e.g. Sarah Ahmed" className={inputClass} />
        </Field>
        <Field id="email" label="Email">
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} />
        </Field>
      </div>

      <Field id="app" label="Interested in">
        <select
          id="app"
          name="app"
          value={selectedApp}
          onChange={(e) => setSelectedApp(e.target.value)}
          className={inputClass}
        >
          <option value="All apps">All apps</option>
          {apps.map((a) => (
            <option key={a.slug} value={a.name}>
              {a.name}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="Message">
        <textarea
          id="message"
          name="message"
          required
          placeholder="Tell us a little about your child, class or practice…"
          className={`${inputClass} min-h-[86px] resize-y`}
        />
      </Field>

      {/* honeypot: real visitors never see or fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {error && <p role="alert" className="text-sm font-bold text-[#c2410c]">{error}</p>}

      {sent ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col gap-3 rounded-2xl border-2 border-[#2bb885]/40 bg-[var(--color-tone-mint)] p-3.5 text-[var(--color-tone-mint-ink)] motion-safe:animate-pop calm:animate-none sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-extrabold">{viaEmail ? "Your email app should open with the message ready!" : "Message sent. We will get back to you soon!"}</p>
              <p className="text-xs font-semibold opacity-85">
                Prepared for {selectedApp} ({role}). Thank you for reaching out.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="cursor-pointer self-start rounded-full bg-surface px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-xs transition hover:scale-105 sm:self-center"
          >
            Send another
          </button>
        </div>
      ) : (
        <button
          type="submit"
          disabled={sending}
          className={buttonClass(
            "primary",
            "h-11.5 w-full justify-center gap-2.5 rounded-xl bg-linear-to-r from-[#ff7a59] via-[#ff5e3a] to-[#ff4726] px-6 text-sm font-extrabold tracking-wide text-white shadow-[0_10px_24px_-8px_rgb(255_87_51/0.55)] before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-white/35 before:to-transparent before:transition-transform before:duration-700 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-8px_rgb(255_87_51/0.65)] hover:before:translate-x-full active:scale-[0.98]"
          )}
        >
          <span className="relative z-10">{sending ? "Sending…" : "Send message"}</span>
          <span
            aria-hidden="true"
            className="relative z-10 grid size-8 place-items-center rounded-full bg-white/20 ring-1 ring-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:bg-white/30"
          >
            <Send size={15} strokeWidth={2.3} />
          </span>
        </button>
      )}
    </form>
  );
}
