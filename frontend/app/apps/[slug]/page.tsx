import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Captions,
  FlaskConical,
  ListOrdered,
  Video,
  CircleCheck,
  CircleX,
  Folder,
  FolderTree,
  PersonStanding,
  Plus,
  Sparkles,
  TriangleAlert,
  Volume2,
  type LucideIcon,
} from "lucide-react";
import {
  apps,
  accent,
  bloomScienceChapters,
  focusGames,
  getApp,
  heroWorlds,
  type AppInfo,
} from "@/lib/apps";
import { AppPhonePair } from "@/components/Mockups";
import { AppMark } from "@/components/AppMark";
import { Icon } from "@/components/Icon";
import { AngelExtras } from "@/components/AngelExtras";
import { BloomSteps, BloomChapters } from "@/components/BloomExtras";
import { NexiaPortals } from "@/components/NexiaPortals";
import { HeroWorlds, FocusGames } from "@/components/FocusExtras";
import { TryFrame } from "@/components/TryFrame";
import { WhoList } from "@/components/WhoList";
import { HowSteps } from "@/components/HowSteps";
import { FeatureBento } from "@/components/FeatureBento";
import { FunCard, FunList, toneAt } from "@/components/FunCard";
import { Emoji } from "@/components/Emoji";
import { Reveal } from "@/components/Reveal";
import { Spotlight } from "@/components/Spotlight";
import { DownloadPanel, StoreBadges } from "@/components/StoreBadges";
import { AngelTalkDemo } from "@/components/demos/AngelTalkDemo";
import { AngelArticDemo } from "@/components/demos/AngelArticDemo";
import { SpellPalsDemo } from "@/components/demos/SpellPalsDemo";
import { KidsLearningDemo } from "@/components/demos/KidsLearningDemo";
import { ScreenshotPhone } from "@/components/Mockups";
import { BloomLearnDemo } from "@/components/demos/BloomLearnDemo";
import { BloomFocusDemo } from "@/components/demos/BloomFocusDemo";
import { NexiaBridgeDemo } from "@/components/demos/NexiaBridgeDemo";
import {
  ButtonLink,
  Chip,
  Container,
  GlassCard,
  buttonClass,
  Kicker,
  Section,
  SectionHead,
  cx,
  demoNoteClass,
  emClass,
  h1Class,
  h2Class,
  leadClass,
  noticeClass,
} from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

// Search results cut descriptions at ~160 characters, so end on a whole word before that.
const clip = (s: string) => (s.length <= 158 ? s : s.slice(0, 157).replace(/\s+\S*$/, "") + "…");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = getApp((await params).slug);
  if (!app) return {};
  return {
    title: `${app.name}: ${app.tagline}`,
    description: clip(app.summary),
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: { title: `${app.name} by Hope Bridge Digital`, description: app.summary, url: `/apps/${app.slug}`, type: "website", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: `${app.name} by Hope Bridge Digital`, description: clip(app.summary), images: ["/opengraph-image"] },
  };
}

const demos = {
  "angel-talk": {
    Demo: AngelTalkDemo,
    title: <>Tap a picture. <span className={emClass}>Hear a voice.</span></>,
    text: "This is how a child talks with Angel Talk. Build a sentence word by word, or switch to Whole Phrases for one-tap sentences.",
  },
  "angel-artic": {
    Demo: AngelArticDemo,
    title: <>Listen. Watch. <span className={emClass}>Say it.</span></>,
    text: "Pick a sound, climb the ladder from sound to story, then try My Turn. Notice that silence never earns a score and effort is always praised.",
  },
  bloomlearn: {
    Demo: BloomLearnDemo,
    title: <>Pick a chapter. <span className={emClass}>Learn it in stages.</span></>,
    text: "Choose Science, Math or English, press play, and watch a sample lesson move stage by stage, with captions in English or Arabic and a question at the end. Try full screen for a classroom projector.",
  },
  "bloom-focus": {
    Demo: BloomFocusDemo,
    title: <>Feelings first, <span className={emClass}>then focus.</span></>,
    text: "Every session starts by asking how the child feels. Try a happy face, then try a tired or worried one.",
  },
  "nexia-bridge": {
    Demo: NexiaBridgeDemo,
    title: <>One child. <span className={emClass}>Every role sees its part.</span></>,
    text: "Open the same child as a parent, therapist, supervisor or administrator, and see what each portal shows and keeps private.",
  },
  "spell-pals": {
    Demo: SpellPalsDemo,
    title: <>Tap the letters. <span className={emClass}>Cheer every try.</span></>,
    text: "Pick a level and spell the word. Try a wrong letter to see the gentle hint: no timer and no penalty, ever.",
  },
  "kids-learning": {
    Demo: KidsLearningDemo,
    title: <>Pick a year. <span className={emClass}>Pop the answer.</span></>,
    text: "Choose a subject and a school year, then tap the balloon with the right answer. Press Hear it to have the question read aloud. A wrong answer is never punished.",
  },
} as const;

// Two floating notes around the phone in each app's hero.
const heroNotes: Record<AppInfo["slug"], [string, string][]> = {
  "angel-talk": [
    ["Spoken aloud", "“I feel tired.”"],
    ["Two languages, one tile", "English + Arabic"],
  ],
  "angel-artic": [
    ["Five minutes a day", "Sound → Syllables → Words → Story"],
    ["Free · No ads · Offline", "Recordings stay on your device"],
  ],
  "spell-pals": [
    ["7 games · 30 stories", "332 words, each with a picture"],
    ["No ads · No accounts", "No tracking, no timers"],
  ],
  "kids-learning": [
    ["Years 1 to 6", "English · Maths · Science"],
    ["4 games + Daily Mission", "Every question can be read aloud"],
  ],
  bloomlearn: [
    ["Video lessons", "One idea per stage"],
    ["Science · Math · English", "Captions in English & Arabic"],
  ],
  "bloom-focus": [
    ["Always just right", "Steps up above 85% accuracy"],
    ["Today's training", "4 games with Rexy Roarson"],
  ],
  "nexia-bridge": [
    ["One shared picture", "Parent · Therapists · Teachers"],
    ["Eight portals", "Each role sees only its part"],
  ],
};

export default async function AppPage({ params }: Props) {
  const app = getApp((await params).slug);
  if (!app) notFound();

  const { Demo, title, text } = demos[app.slug];
  const others = apps.filter((a) => a.slug !== app.slug);
  const [noteA, noteB] = heroNotes[app.slug];

  const sections: [string, string][] = [
    ["#try", "Try it"],
    ["#features", "Features"],
    ["#who", "Who it's for"],
    ["#how", "How it works"],
    ["#compare", "Compare"],
    ...(app.faq ? ([["#faq", "FAQ"]] as [string, string][]) : []),
    ["#download", "Download"],
  ];

  // Bento: when the last row would hold two cards, let the first card span two columns.

  return (
    <div style={accent(app.accent)}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: app.name,
              url: `${siteUrl}/apps/${app.slug}`,
              description: app.summary,
              applicationCategory: "EducationalApplication",
              operatingSystem: app.platforms.join(", "),
              inLanguage: app.languages,
              publisher: { "@type": "Organization", name: "Hope Bridge Digital", url: siteUrl },
            },
            ...(app.faq?.length
              ? [{ "@type": "FAQPage", mainEntity: app.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
              : []),
            { "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              { "@type": "ListItem", position: 2, name: app.name, item: `${siteUrl}/apps/${app.slug}` },
            ] },
          ],
        }}
      />
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate overflow-hidden bg-bg bg-grid-kid pt-32 pb-16 sm:pt-36 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 size-[600px] rounded-full bg-accent/18 blur-[120px] calm:opacity-50" />
          <div className="absolute bottom-0 -left-40 size-[480px] rounded-full bg-gold/18 blur-[120px] calm:opacity-50" />
        </div>
        <Container className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
          <div className="animate-fade-up">
            <nav aria-label="Breadcrumb" className="mb-7 inline-flex items-center rounded-full border border-line bg-surface/90 px-4 py-1.5 text-xs font-bold text-muted shadow-xs">
              <Link href="/" className="no-underline transition hover:text-ink">
                Home
              </Link>
              <span className="mx-2 opacity-50">/</span>
              <Link href="/#apps" className="no-underline transition hover:text-ink">
                Apps
              </Link>
              <span className="mx-2 opacity-50">/</span>
              <span className="text-ink">{app.name}</span>
            </nav>
            <div className="mb-5 flex items-center gap-4">
              <AppMark app={app} size="lg" />
              <span className="rounded-full border border-line bg-surface px-3.5 py-1 text-sm font-extrabold tracking-wide text-ink-soft shadow-xs">
                {app.category}
              </span>
            </div>
            <h1 className={h1Class}>
              {app.name}
              <span className="mt-2 block text-[0.48em] leading-tight tracking-[0.01em]"><span className={emClass}>{app.tagline}</span></span>
            </h1>
            <p className={cx(leadClass, "mt-6 max-w-[620px]")}>{app.intro}</p>

            <dl className="mt-8 grid max-w-[620px] gap-0 rounded-2xl border-2 border-line bg-surface/85 px-5 shadow-soft">
              {[
                ["Platforms", app.platforms],
                ["Languages", app.languages],
              ].map(([label, items], i) => (
                <div key={label as string} className={cx("grid gap-2 py-3.5 sm:grid-cols-[130px_1fr] sm:items-center", i > 0 && "border-t border-line")}>
                  <dt className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-muted">{label as string}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {(items as string[]).map((x) => (
                      <Chip key={x} className="bg-bg">
                        {x}
                      </Chip>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#try" variant="accent">
                Try it live
              </ButtonLink>
              <ButtonLink href="/#contact" variant="ghost">
                Request access
              </ButtonLink>
            </div>
            <StoreBadges app={app} className="mt-7" />
          </div>

          {/* Stage */}
            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="relative isolate flex min-h-[330px] items-center justify-center p-4 sm:min-h-[460px]">
                <AppPhonePair slug={app.slug} />
              </div>

              {/* Feature highlights placed cleanly below stage - never overlaps phone */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <GlassCard className="rounded-2xl border-2 border-line bg-surface shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    {app.slug === "angel-talk" ? (
                      <Volume2 size={13} aria-hidden="true" style={{ color: app.accent }} />
                    ) : (
                      <Sparkles size={13} aria-hidden="true" style={{ color: app.accent }} />
                    )}{" "}
                    {noteA[0]}
                  </div>
                  <p className="font-display text-[1.08rem] leading-snug text-ink">{noteA[1]}</p>
                </GlassCard>

                <GlassCard className="rounded-2xl border-2 border-line bg-surface shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    <Sparkles size={13} aria-hidden="true" style={{ color: app.accent }} /> {noteB[0]}
                  </div>
                  <p className="text-[0.95rem] leading-snug font-extrabold text-ink">{noteB[1]}</p>
                </GlassCard>
              </div>
            </div>
        </Container>
      </section>

      {/* ───────────── Section nav ───────────── */}
      <div className="sticky top-[84px] z-40 px-3">
        <nav
          aria-label={`${app.name} sections`}
          className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border-2 border-line bg-surface/92 p-1.5 shadow-lift backdrop-blur-xl"
        >
          {sections.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="shrink-0 rounded-full px-4 py-2 text-sm font-extrabold whitespace-nowrap text-ink-soft no-underline transition hover:bg-accent hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* ───────────── Live demo ───────────── */}
      <Section id="try" className="scroll-mt-36">
        <Container>
          <SectionHead kicker="02 — Try it live" title={title}>
            {text}
          </SectionHead>
          <TryFrame name={app.name} accent={app.accent} mark={<AppMark app={app} size="sm" className="size-6! rounded-md! shadow-none!" />}>
            <Demo />
          </TryFrame>
        </Container>
      </Section>

      {/* ───────────── Features (bento) ───────────── */}
      <Section id="features" tone="alt" className="scroll-mt-36">
        <Container>
          <SectionHead kicker="03 — Features" title={<>Everything inside <span className={emClass}>{app.name}</span></>} />
          <FeatureBento accent={app.accent} features={app.features.map((f) => ({ title: f.title, items: f.items, icon: <Icon name={f.icon} /> }))} />
        </Container>
      </Section>

      <Extras app={app} />

      {/* ───────────── Who it's for ───────────── */}
      <Section id="who" className="scroll-mt-36">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHead align="left" kicker="04 — Who it's for" title={<>Made for children, and the <span className={emClass}>grown-ups beside them</span></>} className="lg:sticky lg:top-40 lg:mb-0 lg:self-start" />
          <WhoList accent={app.accent} items={app.audience} />
        </Container>
      </Section>

      {/* ───────────── How it works ───────────── */}
      <Section id="how" className="scroll-mt-36 overflow-hidden">
        <Container className="relative">
          <Reveal className="mb-14 max-w-[760px]">
            <Kicker className="text-ink-soft">
              05 — How it works
            </Kicker>
            <h2 className={h2Class}>
              Up and running in <span className={emClass}>three steps</span>
            </h2>
          </Reveal>
          <HowSteps accent={app.accent} steps={app.steps} />
        </Container>
      </Section>

      {/* ───────────── Comparison ───────────── */}
      <Section id="compare" className="scroll-mt-36">
        <Container>
          <SectionHead kicker="06 — At a glance" title={app.comparisonTitle} />
          <Reveal>
            <div role="region" aria-label={app.comparisonTitle} tabIndex={0} className="overflow-x-auto rounded-[28px] border-2 border-[#10201f] bg-white shadow-[6px_6px_0_#10201f]">
              <table className="w-full min-w-[720px] border-collapse text-left text-base leading-snug">
                <thead>
                  <tr>
                    {app.comparison.columns.map((c, i) => (
                      <th
                        key={i}
                        scope="col"
                        className={cx(
                          "px-4 py-5 align-middle font-display text-base tracking-normal sm:px-6",
                          i === 1 ? "bg-accent text-white" : "bg-[#fdeeb4] text-[#10201f]"
                        )}
                      >
                        {i === 1 ? (
                          <span className="flex items-center gap-2.5 text-base tracking-normal">
                            <AppMark app={app} size="sm" className="size-9! rounded-lg! bg-white/20! shadow-none!" />
                            {c}
                          </span>
                        ) : (
                          c
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {app.comparison.rows.map((r) => (
                    <tr key={r[0]} className="border-t-2 border-[#10201f]/15 transition-colors duration-300 even:bg-[#fdf8ee] hover:bg-[#e4deff]/60">
                      {r.map((cell, i) => {
                        const Cell = i === 0 ? "th" : "td";
                        return (
                          <Cell
                            scope={i === 0 ? "row" : undefined}
                            key={i}
                            className={cx(
                              "px-4 py-4 align-middle sm:px-6",
                              i === 0 && "font-semibold text-ink",
                              i === 1 && "bg-[#e4deff]/70 font-semibold text-ink",
                              i > 1 && "text-ink-soft"
                            )}
                          >
                            <CompareCell value={cell} />
                          </Cell>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {app.comparison.note && <p className="mt-4 max-w-[860px] text-[0.85rem] text-muted">{app.comparison.note}</p>}
          </Reveal>
        </Container>
      </Section>

      {/* ───────────── FAQ ───────────── */}
      {app.faq && (
        <Section id="faq" className="scroll-mt-36">
          <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHead align="left" kicker="07 — FAQ" title={<>Questions <span className={emClass}>parents ask</span></>} className="lg:mb-0" />
            <div className="grid gap-3">
              {app.faq.map((f, i) => (
                <details key={f.q} style={{ backgroundColor: ["#fde1f8", "#b3fbff", "#fdeeb4", "#7dffd0", "#ffdcc7"][i % 5] }} className="group rounded-[22px] border-2 border-[#10201f] px-6 text-[#10201f] shadow-[4px_4px_0_#10201f] transition-[translate,box-shadow] duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#10201f] open:shadow-[6px_6px_0_#10201f]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.2rem] leading-snug [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-white transition duration-300 group-open:rotate-45 group-open:bg-[#10201f] group-open:text-white"
                    >
                      <Plus size={16} />
                    </span>
                  </summary>
                  <p className="motion-safe:animate-swap-in max-w-[640px] pb-5 font-medium text-[#1b3b3f]">{f.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* ───────────── Download + benefits ───────────── */}
      <Section id="download" className="scroll-mt-36">
        <Container>
          <Reveal>
            <DownloadPanel app={app} />
          </Reveal>
          {app.disclaimer && (
            <div className={cx(noticeClass, "mt-6 grid gap-2")}>
              <p>
                <strong className="text-ink">Please note:</strong> {app.disclaimer}
              </p>
            </div>
          )}
        </Container>
      </Section>

      {/* ───────────── Other apps ───────────── */}
      <Section tone="alt" className="overflow-hidden py-16! md:py-24!">
        <Container>
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Kicker>09 — Keep exploring</Kicker>
              <h2 className={h2Class}>
                More from <span className={emClass}>Hope Bridge Digital</span>
              </h2>
            </div>
            <Link href="/#apps" className={buttonClass("ghost")}>
              See all apps
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 120}>
                <Link
                  href={`/apps/${o.slug}`}
                  style={{ ...accent(o.accent), backgroundColor: `color-mix(in srgb, ${o.accent} 16%, white)` }}
                  className="group relative flex min-h-[220px] items-center gap-5 overflow-hidden rounded-[32px] border-2 border-[#10201f] p-6 text-[#10201f] no-underline shadow-[6px_6px_0_#10201f] transition-[translate,rotate,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-2 hover:rotate-[-0.8deg] hover:shadow-[10px_12px_0_#10201f] sm:gap-7 sm:p-9"
                >
                  <span aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full opacity-30 transition-transform duration-700 group-hover:scale-150" style={{ background: o.accent }} />
                  <span aria-hidden="true" className="pointer-events-none absolute right-6 bottom-5 font-display text-[6rem] leading-none text-[#10201f]/[0.06]">
                    0{i + 1}
                  </span>
                  <span className="relative transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:hidden">
                    <AppMark app={o} size="md" />
                  </span>
                  <span className="relative hidden transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:block">
                    <AppMark app={o} size="lg" />
                  </span>
                  <div className="relative min-w-0 flex-1">
                    <h3 className="font-display text-[1.5rem] leading-tight sm:text-[2rem]">{o.name}</h3>
                    <p className="mt-1.5 font-semibold text-[#1b3b3f]">{o.tagline}</p>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-white px-4 py-1.5 text-sm font-extrabold shadow-[2px_2px_0_#10201f] transition-[gap,background-color] duration-300 group-hover:gap-3.5 group-hover:bg-[#ffe45e]">
                      Explore
                      <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}

const verbForms: [string, string, string][] = [
  ["Go", "1st", "#7a5af5"],
  ["Went", "2nd", "#12a37b"],
  ["Gone", "3rd", "#f0784a"],
  ["Going", "4th", "#4b52d6"],
];

const treeList = "ml-2 list-none border-l border-dashed border-ink/20 py-1 pl-6";

const nexiaPortals: [string, string][] = [
  ["Parent", "Progress, home practice, messages and Child Mode"],
  ["Behavior (ABA)", "Datasheets, targets, graphs, BIP and notes"],
  ["Speech (SLP)", "Plan, drills, goals, practice and graphs"],
  ["Occupational therapy", "Plan, tools, checklists, goals and graphs"],
  ["Remedial", "Plan, goals, graphs and notes"],
  ["Teacher", "Today, students, notes and Family"],
  ["Supervisor", "Reviews, staff observation, reports and templates"],
  ["Administrator", "Portals, cases, centres, billing and settings"],
];

function Extras({ app }: { app: AppInfo }) {
  if (app.slug === "angel-talk") {
    return (
      <Section>
        <Container>
          <AngelExtras emClass={emClass} />
        </Container>
      </Section>
    );
  }

  if (app.slug === "angel-artic") {
    return (
      <Section>
        <Container>
          <SectionHead kicker="Inside the app" title={<>A calm ladder, <span className={emClass}>one small step at a time</span></>}>
            Pick a sound, climb from a single sound up to a story, and watch where the lips, teeth and tongue go.
          </SectionHead>
          <Reveal>
            <div className="mx-auto max-w-[920px] overflow-hidden rounded-[32px] border-2 border-line bg-[#f6efff] shadow-soft">
              <Image src="/angel-artic/hero.jpg" alt="Angel Artic on two phones: the sound picker with early sounds, and the /s/ practice screen with the word sun and Listen, Watch mouth and My Turn buttons" width={1600} height={1200} sizes="(min-width:1024px) 920px, 100vw" className="h-auto w-full" />
            </div>
          </Reveal>
        </Container>
      </Section>
    );
  }

  if (app.slug === "spell-pals") {
    return (
      <Section>
        <Container>
          <SectionHead kicker="Inside the app" title={<>Games, stories <span className={emClass}>and an adventure map</span></>}>
            From the home screen and word of the day to seven spelling games, read-aloud picture stories and a map that opens stage by stage.
          </SectionHead>
          <Reveal>
            <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[32px] border-2 border-line bg-[#e9ecff] shadow-soft">
              <Image src="/spell-pals/showcase.jpg" alt="Spell Pals on four phones: the home screen with the word of the day, the Spell the Word game, a read-aloud picture story and the adventure map" width={1800} height={940} sizes="(min-width:1100px) 1100px, 100vw" className="h-auto w-full" />
            </div>
          </Reveal>
        </Container>
      </Section>
    );
  }

  if (app.slug === "kids-learning") {
    const shots: [string, string, string][] = [
      ["/kids-learning/welcome.jpg", "Welcome", "Play now, or save a player profile and a parent PIN"],
      ["/kids-learning/home.jpg", "Home", "Stars, coins, the Daily Mission and three subject islands"],
      ["/kids-learning/games.jpg", "Games", "Pick a subject, then a game for the current year"],
      ["/kids-learning/rewards.jpg", "Rewards", "Stars, coins and 12 stickers to collect"],
    ];
    return (
      <Section>
        <Container>
          <SectionHead kicker="Inside the app" title={<>A friendly app, <span className={emClass}>from first tap to rewards</span></>}>
            Real screens from the app: a welcome with no sign-up, islands for each subject, games for every year and rewards that are only ever earned.
          </SectionHead>
          <div className="flex flex-wrap items-start justify-center gap-x-8 gap-y-12">
            {shots.map(([src, name, text]) => (
              <figure key={name} className="m-0 flex w-[258px] flex-col items-center text-center">
                <ScreenshotPhone src={src} alt={`Kids Learning App ${name.toLowerCase()} screen`} />
                <figcaption className="mt-4 max-w-[240px]">
                  <span className="block font-display text-xl text-ink">{name}</span>
                  <span className="mt-0.5 block text-sm font-semibold text-ink-soft">{text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>
    );
  }

  if (app.slug === "nexia-bridge") {
    return (
      <Section>
        <Container>
          <SectionHead kicker="Eight portals" title={<>One portal <span className={emClass}>for every role</span></>}>
            On a phone the tabs sit in a bottom bar; on a computer they become a menu on the left. Supervisor and Administrator are
            designed for a computer, with tables and side panels.
          </SectionHead>
          <NexiaPortals portals={nexiaPortals} accent={app.accent} />
        </Container>
      </Section>
    );
  }

  if (app.slug === "bloom-focus") {
    return (
      <>
        <Section>
          <Container>
            <SectionHead kicker="Heroes" title={<>40 heroes in <span className={emClass}>8 worlds</span></>}>
              Children pick up to 3 heroes who live inside every game, say hello by name and cheer every win. They can even make a hero
              from a photo of a favourite toy or pet.
            </SectionHead>
            <HeroWorlds accent={app.accent} worlds={heroWorlds.map((w) => ({ name: w.name, heroes: w.heroes, icon: <Icon name={w.icon} size={26} /> }))} />
          </Container>
        </Section>
        <Section tone="alt">
          <Container>
            <SectionHead kicker="Games" title={<>15 focus games, <span className={emClass}>12+ attention skills</span></>}>
              Every game adapts as the child plays, plus a Fun Zone reward with Bubble Pop, Hero Match and Connect the Dots.
            </SectionHead>
            <FocusGames accent={app.accent} games={focusGames} />
          </Container>
        </Section>
      </>
    );
  }

  if (app.slug === "bloomlearn") {
    return (
      <>
        {/* ───────────── How a video lesson works ───────────── */}
        <Section>
          <Container>
            <SectionHead kicker="How a lesson works" title={<>One chapter, <span className={emClass}>four calm steps</span></>}>
              Every BloomLearn lesson follows the same predictable pattern, so children always know what comes next.
            </SectionHead>
            <BloomSteps accent={app.accent} steps={bloomLessonSteps.map(({ icon: Artwork, title, text }) => ({ icon: <Artwork size={22} strokeWidth={1.9} />, title, text }))} />
          </Container>
        </Section>

        {/* ───────────── Chapter library ───────────── */}
        <Section tone="alt">
          <Container>
            <SectionHead kicker="Chapter library" title={<>Science, Math <span className={emClass}>& English</span></>}>
              Lessons are organised by subject, grade and chapter, so revision at home follows the school book.
            </SectionHead>

            <BloomChapters
              accent={app.accent}
              scienceIcon={<FlaskConical strokeWidth={1.9} aria-hidden="true" />}
              chapters={bloomScienceChapters.map((ch) => ({ id: ch.id, number: ch.number, title: ch.title, concepts: ch.concepts, icon: <Icon name={ch.icon} size={29} /> }))}
              subjects={bloomOtherSubjects.map((o) => ({ title: o.title, chapters: o.chapters, icon: <Icon name={o.icon} size={24} /> }))}
            />
          </Container>
        </Section>
      </>
    );
  }

  return null;
}

const bloomLessonSteps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Video, title: "Watch", text: "A short narrated video shows one idea at a time, with calm animation and no flashing." },
  { icon: ListOrdered, title: "Learn in stages", text: "The video is split into stages. Each stage teaches one key word, and any stage can be replayed." },
  { icon: Captions, title: "Read along", text: "Captions in English or Arabic help children connect what they hear with what they read." },
  { icon: CircleCheck, title: "Check", text: "A short question at the end checks understanding, with gentle feedback and no pressure." },
];

const bloomOtherSubjects = [
  {
    icon: "Calculator" as const,
    title: "Math · Grades 1–2",
    chapters: ["Numbers to 10", "Numbers to 100", "Adding", "Taking away", "Shapes", "Measuring length", "Telling the time", "Money"],
  },
  {
    icon: "BookOpen" as const,
    title: "English · Grades 1–2",
    chapters: ["Letter sounds", "Colours", "My family", "Position words", "Action words", "Simple sentences", "Short stories"],
  },
];


const marks = {
  "✅": { Icon: CircleCheck, cls: "text-emerald", label: "Yes" },
  "❌": { Icon: CircleX, cls: "text-coral", label: "No" },
  "⚠️": { Icon: TriangleAlert, cls: "text-gold", label: "Partly" },
} as const;

/** Comparison cell: a leading ✅ / ❌ / ⚠️ in the data becomes a proper icon. */
function CompareCell({ value }: { value: string }) {
  const m = value.match(/^(✅|❌|⚠️)\s*(.*)$/u);
  if (!m) return <>{value}</>;
  const { Icon: I, cls, label } = marks[m[1] as keyof typeof marks];
  return (
    <span className="inline-flex items-start gap-2">
      <I size={19} strokeWidth={2} className={cx("mt-[2px] shrink-0", cls)} aria-label={m[2] ? undefined : label} aria-hidden={m[2] ? true : undefined} />
      {m[2] && <span>{m[2]}</span>}
    </span>
  );
}
