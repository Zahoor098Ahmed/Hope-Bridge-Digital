import { Check } from "lucide-react";
import type { AppInfo } from "@/lib/apps";
import { storesFor, type Store } from "@/lib/downloads";
import { cx } from "./ui";
import { Reveal } from "./Reveal";
import { AppMark } from "./AppMark";

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.24 2.73 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.3-.88-2.33-3.5zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22z" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path d="M4.2 2.6 13.6 12l-9.4 9.4a1.4 1.4 0 0 1-.7-1.2V3.8c0-.5.3-1 .7-1.2z" fill="#34d399" />
      <path d="m16.9 8.7-3.3 3.3-9.4-9.4c.4-.2 1-.2 1.4.1l11.3 6z" fill="#60a5fa" />
      <path d="M16.9 15.3 5.6 21.3c-.4.3-1 .3-1.4.1l9.4-9.4 3.3 3.3z" fill="#f87171" />
      <path d="m20.4 13.3-3.5 2-3.3-3.3 3.3-3.3 3.5 2c1 .6 1 2 0 2.6z" fill="#fbbf24" />
    </svg>
  );
}

const storeInfo: Record<Store, { small: string; big: string; Glyph: () => React.ReactElement }> = {
  appStore: { small: "Download on the", big: "App Store", Glyph: AppleGlyph },
  googlePlay: { small: "Get it on", big: "Google Play", Glyph: PlayGlyph },
};

/** App Store / Google Play badges. A store without a link shows as "Coming soon". */
export function StoreBadges({ app, className, dark }: { app: AppInfo; className?: string; dark?: boolean }) {
  return (
    <div className={cx("flex flex-wrap gap-3", className)}>
      {storesFor(app).map(({ store, href }) => {
        const { small, big, Glyph } = storeInfo[store];
        const body = (
          <>
            <Glyph />
            <span className="text-left leading-tight">
              <span className="block text-[0.66rem] font-medium tracking-wide opacity-75">{small}</span>
              <span className="block text-[1.02rem] font-semibold tracking-tight">{big}</span>
            </span>
            {!href && (
              <span className="absolute -top-2.5 -right-2 rounded-full bg-gold px-2 py-0.5 text-[0.62rem] font-bold tracking-wide text-[#12142b] uppercase shadow-soft">
                Coming soon
              </span>
            )}
          </>
        );
        const cls = cx(
          "relative inline-flex min-h-[54px] items-center gap-2.5 rounded-2xl border px-4 py-2 no-underline transition duration-300",
          dark ? "border-2 border-[#10201f] bg-[#10201f] text-white shadow-[4px_4px_0_rgba(16,32,31,0.35)]" : "border-transparent bg-[#12142b] text-white",
          href ? "hover:-translate-y-1 hover:-rotate-1 hover:shadow-[6px_7px_0_rgba(16,32,31,0.35)]" : "cursor-default"
        );
        return href ? (
          <a key={store} href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${small} ${big}: ${app.name}`}>
            {body}
          </a>
        ) : (
          <span key={store} className={cls} aria-label={`${app.name} on ${big}: coming soon`} role="img">
            {body}
          </span>
        );
      })}
    </div>
  );
}

/** Full download block for an app page: store badges plus the benefits you get. */
export function DownloadPanel({ app }: { app: AppInfo }) {
  const tints = ["#fde1f8", "#b3fbff", "#fdeeb4", "#e4deff", "#ffdcc7"];
  return (
    <div className="relative isolate grid gap-10 overflow-hidden rounded-[40px] border-2 border-[#10201f] bg-[#fdeeb4] p-7 text-[#10201f] shadow-[8px_8px_0_#10201f] sm:p-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(16,32,31,0.09)_1.4px,transparent_1.6px)] [background-size:20px_20px]" />
      <div aria-hidden="true" className="absolute -top-24 -left-16 -z-10 size-[380px] rounded-full bg-[#7dffd0]/60 blur-[90px]" />
      {/* floating stickers */}
      <svg aria-hidden="true" viewBox="0 0 60 60" className="pointer-events-none absolute top-6 right-8 size-14 motion-safe:animate-sway">
        <path d="M30 5l7 16 17 2-13 11 4 17-15-9-15 9 4-17L6 23l17-2z" fill="#ffe45e" stroke="#10201f" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 60 60" className="pointer-events-none absolute right-[38%] bottom-5 hidden size-10 motion-safe:animate-sway [animation-delay:-1.5s] lg:block">
        <path d="M30 52C8 36 6 20 16 13c7-4 13 0 14 6 1-6 7-10 14-6 10 7 8 23-14 39z" fill="#fd9ac9" stroke="#10201f" strokeWidth="3" strokeLinejoin="round" />
      </svg>

      <div className="relative">
        <span className="mb-5 inline-block rounded-full border-2 border-[#10201f] bg-white px-3.5 py-1 text-xs font-extrabold tracking-[0.18em] uppercase">
          08 — Download
        </span>
        <div className="mb-5 flex items-center gap-4">
          <span className="motion-safe:animate-sway"><AppMark app={app} size="lg" /></span>
        </div>
        <h2 className="mb-5 text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] tracking-[0.01em]">
          Get <span className="rounded-xl bg-[#ff6b4a] px-3 text-white">{app.name}</span>
        </h2>
        <p className="mb-8 max-w-[480px] font-medium text-[#1b3b3f]">
          Available for {app.platforms.join(", ").replace(/, ([^,]*)$/, " and $1")}, in {app.languages.length > 1 ? "English and Arabic" : app.languages[0]}.{" "}
          {storesFor(app).some((s) => s.href) ? "Download it today." : "Store links are on their way. Contact us for early access."}
        </p>
        <StoreBadges app={app} dark />
      </div>
      <div className="relative">
        <div className="mb-4 text-xs font-extrabold tracking-[0.18em] uppercase">What you get</div>
        <ul className="grid gap-3">
          {app.why.map((w, i) => (
            <li key={w.title}>
              <Reveal delay={i * 90}>
                <div
                  style={{ backgroundColor: tints[i % tints.length] }}
                  className="flex gap-3.5 rounded-2xl border-2 border-[#10201f] p-4 shadow-[3px_3px_0_#10201f] transition duration-300 hover:-translate-y-0.5 hover:translate-x-1 hover:shadow-[5px_5px_0_#10201f]"
                >
                  <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-white">
                    <Check size={14} strokeWidth={3.2} />
                  </span>
                  <span>
                    <span className="block font-display text-lg leading-tight">{w.title}</span>
                    <span className="text-[0.93rem] font-medium text-[#1b3b3f]">{w.text}</span>
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
