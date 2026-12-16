"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Download, Loader2 } from "lucide-react";

const input = "w-full min-h-12 rounded-xl border-2 border-[#10201f] bg-white px-4 text-base font-semibold text-[#10201f] outline-none focus:shadow-[3px_3px_0_#10201f]";

/** Name and email are all that is needed for a free item. */
export function FreeDownload({ id }: { id: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/free", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, id }) });
      const j = await r.json();
      if (!r.ok || !j.viewUrl) throw new Error(j.error || "Something went wrong. Please try again.");
      router.push(j.viewUrl);
    } catch (x) {
      setError(x instanceof Error ? x.message : "Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 grid gap-3">
      <label className="block text-sm font-extrabold">Your name
        <input name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder="Jane Smith" className={`${input} mt-1`} />
      </label>
      <label className="block text-sm font-extrabold">Email
        <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" className={`${input} mt-1`} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && <p role="alert" className="text-sm font-extrabold text-[#c2410c]">{error}</p>}
      <button type="submit" disabled={busy} className="flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#10201f] bg-[#ff6b4a] px-6 text-lg font-extrabold text-white shadow-[4px_4px_0_#10201f] transition hover:-translate-y-0.5 disabled:opacity-60">
        {busy ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
        {busy ? "Preparing your download…" : "Get my free download"}
      </button>
      <p className="text-xs font-semibold text-ink-soft">
        We use your name and email to deliver the file and send one thank-you email with a feedback request. See our <Link href="/privacy" className="font-extrabold underline">privacy policy</Link>.
      </p>
    </form>
  );
}
