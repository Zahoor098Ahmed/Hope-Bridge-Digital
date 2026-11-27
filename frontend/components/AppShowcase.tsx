"use client";

import { useState } from "react";
import { accent, type AppInfo } from "@/lib/apps";
import { AppMark } from "./AppMark";
import { AppPhonePair } from "./Mockups";
import { StoreBadges } from "./StoreBadges";
import { ButtonLink, CheckList, cx, emClass } from "./ui";

/** Tabbed product showcase: pick an app on the left, see it on a large stage on the right. */
export function AppShowcase({ apps }: { apps: AppInfo[] }) {
  const [active, setActive] = useState(0);
  const app = apps[active];

  return (
    <div className="grid gap-5 lg:grid-cols-[264px_minmax(0,1fr)] 2xl:grid-cols-[288px_minmax(0,1fr)] lg:gap-6">
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Our apps"
        className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible"
      >
        {apps.map((a, i) => {
          const selected = i === active;
          return (
            <button
              key={a.slug}
              role="tab"
              id={`tab-${a.slug}`}
              aria-selected={selected}
              aria-controls={`panel-${a.slug}`}
              onClick={() => setActive(i)}
              style={accent(a.accent)}
              className={cx(
                "group relative flex min-w-[218px] snap-start sm:min-w-[250px] shrink-0 cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition duration-300 max-w-[270px] lg:min-w-0 lg:max-w-none",
                selected ? "border-accent/40 bg-surface" : "border-transparent hover:border-line hover:bg-surface"
              )}
            >
              <AppMark app={a} />
              <span className="min-w-0">
                <span className="block text-lg font-bold tracking-tight">{a.name}</span>
                <span className="block text-sm leading-snug text-muted">{a.category}</span>
              </span>
              <span
                aria-hidden="true"
                className={cx(
                  "absolute inset-y-4 left-0 w-1 rounded-r-full bg-accent transition-opacity",
                  selected ? "opacity-100" : "opacity-0"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <div
        key={app.slug}
        role="tabpanel"
        id={`panel-${app.slug}`}
        aria-labelledby={`tab-${app.slug}`}
        style={accent(app.accent)}
        className="grid animate-fade-up overflow-hidden rounded-[28px] border border-line bg-surface shadow-soft md:grid-cols-[minmax(0,1fr)_minmax(0,1.28fr)]"
      >
        <div className="flex min-w-0 flex-col p-6 sm:p-8 2xl:p-10">
          <div className="mb-6 flex items-center gap-3">
            <AppMark app={app} size="sm" />
            <span className="text-sm font-semibold text-muted">{app.category}</span>
          </div>
          <h3 className="mb-4 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] font-medium tracking-[-0.03em]">
            {app.name}
            <span className="block text-[0.62em] leading-tight"><span className={emClass}>{app.tagline}</span></span>
          </h3>
          <p className="mb-7 text-ink-soft text-pretty">{app.summary}</p>
          <CheckList items={app.highlights} className="mb-8" />
          <div className="mt-auto">
            <StoreBadges app={app} className="mb-7 grid! grid-cols-2 gap-2! [&>*]:min-w-0 [&>*]:gap-1.5 [&>*]:px-2 [&>*>svg]:size-5 [&>*>svg]:shrink-0 [&>*>span:last-child]:right-0" />
            <div className="flex items-stretch gap-2">
              <ButtonLink href={`/apps/${app.slug}`} variant="accent" className="min-w-0 gap-1.5! whitespace-normal! py-2 pl-3! text-center text-sm! [&>span]:size-6 [&>span]:shrink-0">
                Explore {app.name}
              </ButtonLink>
              <ButtonLink href={`/apps/${app.slug}#try`} variant="ghost" className="shrink-0 px-3! text-sm!">
                Try it live
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Stage */}
        <div className="relative isolate flex min-h-[330px] items-center justify-center bg-surface px-2 py-5 sm:min-h-[460px] sm:px-3">
          <AppPhonePair slug={app.slug} size="large" />
        </div>
      </div>
    </div>
  );
}
