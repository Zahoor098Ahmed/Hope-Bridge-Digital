"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Download, Mail, X } from "lucide-react";

export function DownloadReviewPopup({ href, title, reviewEmail }: { href: string; title: string; reviewEmail: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const reviewHref = `mailto:${reviewEmail}?subject=${encodeURIComponent(`My review of ${title}`)}`;

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#10201f] bg-[#7dffd0] px-5 text-sm font-extrabold no-underline shadow-[3px_3px_0_#10201f] transition hover:-translate-y-0.5"
      >
        <Download size={16} strokeWidth={3} /> Download
      </a>
      {open && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#10201f]/55 p-4" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
          <section role="dialog" aria-modal="true" aria-labelledby="download-thanks-title" className="relative w-full max-w-lg rounded-[28px] border-2 border-[#10201f] bg-white p-6 shadow-[7px_7px_0_#10201f] sm:p-8">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 grid size-10 cursor-pointer place-items-center rounded-full border-2 border-[#10201f] bg-[#fffdf5]">
              <X size={18} />
            </button>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-[#7dffd0] px-4 py-1.5 text-sm font-extrabold">
              <CheckCircle2 size={16} /> Your download is starting
            </p>
            <h2 id="download-thanks-title" className="pr-10 font-display text-3xl">Thank you!</h2>
            <p className="mt-3 font-semibold leading-relaxed text-ink-soft">
              We hope you enjoy <strong className="text-[#10201f]">{title}</strong>. Hope Bridge Digital makes practical learning books and apps for children, families, teachers and therapists.
            </p>
            <div className="mt-5 rounded-2xl border-2 border-[#10201f] bg-[#fff7d5] p-4">
              <h3 className="font-display text-xl">Would you share a quick review?</h3>
              <p className="mt-1 text-sm font-semibold leading-relaxed text-ink-soft">After you’ve had a chance to use the book, tell us what you liked or what could be better. Your feedback helps us improve our resources.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={reviewHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[#10201f] bg-[#ff6b4a] px-5 font-extrabold text-white no-underline shadow-[3px_3px_0_#10201f]">
                <Mail size={17} /> Share a review
              </a>
              <button type="button" onClick={() => setOpen(false)} className="min-h-12 cursor-pointer rounded-full border-2 border-[#10201f] bg-white px-5 font-extrabold">Maybe later</button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
