"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { apps } from "@/lib/apps";
import { site } from "@/lib/site";
import { ArrowChip, buttonClass } from "./ui";

const inputClass =
  "min-h-12 w-full min-w-0 rounded-xl border border-line bg-bg px-4 py-3.5 font-medium text-ink outline-none transition placeholder:text-muted/70 focus:border-ink/40 focus:bg-surface focus:ring-4 focus:ring-brand/10";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink-soft">
        {label}
      </label>
      {children}
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `[${d.get("app")}] Message from ${d.get("name")} (${d.get("role")})`;
    const body = `${d.get("message")}\n\n— ${d.get("name")}\n${d.get("email")}\n${d.get("role")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-[28px] border border-line bg-surface p-5 shadow-soft sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Your name">
          <input id="name" name="name" required autoComplete="name" className={inputClass} />
        </Field>
        <Field id="email" label="Email">
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="role" label="I am a…">
          <select id="role" name="role" defaultValue="Parent" className={inputClass}>
            <option>Parent</option>
            <option>Teacher</option>
            <option>Therapist</option>
            <option>School or clinic</option>
            <option>Other</option>
          </select>
        </Field>
        <Field id="app" label="Interested in">
          <select id="app" name="app" defaultValue="All apps" className={inputClass}>
            <option>All apps</option>
            {apps.map((a) => (
              <option key={a.slug}>{a.name}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="message" label="Message">
        <textarea
          id="message"
          name="message"
          required
          placeholder="Tell us a little about your child, class or practice…"
          className={`${inputClass} min-h-[130px] resize-y`}
        />
      </Field>
      <button type="submit" className={buttonClass("primary", "justify-between sm:justify-self-start")}>
        Send message
        <ArrowChip />
      </button>
      <p className="text-sm leading-relaxed text-ink-soft" aria-live="polite">
        {sent ? "Your email app should open with the message ready. Thank you!" : "This opens your email app with your message ready to send."}
      </p>
    </form>
  );
}
