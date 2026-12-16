import type { Metadata } from "next";
import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Globe,
  GraduationCap,
  Heart,
  Layers,
  Compass,
  HandHeart,
  Handshake,
  House,
  LockKeyhole,
  Mail,
  School,
  Smartphone,
  Stethoscope,
  Timer,
  Users,
  Wallet,
  WifiOff,
  Languages,
  Leaf,
  ShieldCheck,
  Volume2,
} from "lucide-react";
import { apps, accent } from "@/lib/apps";
import { site, siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { HeroDeviceShowcase } from "@/components/HeroDeviceShowcase";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { AppMark } from "@/components/AppMark";
import { FunCard, toneAt } from "@/components/FunCard";
import { AppShowcase } from "@/components/AppShowcase";
import { Reveal } from "@/components/Reveal";
import { Spotlight } from "@/components/Spotlight";
import { WhyUsBento } from "@/components/WhyUsBento";
import {
  ButtonLink,
  Container,
  Kicker,
  Section,
  SectionHead,
  cx,
  emClass,
  h1Class,
  h2Class,
  leadClass,
} from "@/components/ui";

// Below-the-fold sections load as separate chunks, so the first screen ships and hydrates less JavaScript.
const PromiseShowcase = dynamic(() => import("@/components/PromiseShowcase").then((m) => m.PromiseShowcase));
const ContactEnvelope = dynamic(() => import("@/components/ContactEnvelope").then((m) => m.ContactEnvelope));
const ContactDecorations = dynamic(() => import("@/components/ContactDecorations").then((m) => m.ContactDecorations));
const WhoAccordion = dynamic(() => import("@/components/WhoAccordion").then((m) => m.WhoAccordion));
const JourneyPath = dynamic(() => import("@/components/JourneyPath").then((m) => m.JourneyPath));
const Approach = dynamic(() => import("@/components/Approach").then((m) => m.Approach));
const Shop = dynamic(() => import("@/components/Shop").then((m) => m.Shop));
const StartWhere = dynamic(() => import("@/components/StartWhere").then((m) => m.StartWhere));
const ReviewsSection = dynamic(() => import("@/components/ReviewsSection").then((m) => m.ReviewsSection));

export const metadata: Metadata = { alternates: { canonical: "/" } };

const tickerItems = [
  { label: "English", icon: Globe, tint: "#4f7bff" },
  { label: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629", icon: Languages, tint: "#18a57b" },
  { label: "Parents", icon: Users, tint: "#ff6b4a" },
  { label: "Teachers", icon: GraduationCap, tint: "#7a5af5" },
  { label: "Therapists", icon: Stethoscope, tint: "#18a57b" },
  { label: "Schools", icon: School, tint: "#f0a400" },
  { label: "Clinics", icon: Building2, tint: "#4f7bff" },
  { label: "Families", icon: Heart, tint: "#ff6b4a" },
];

const statStyles = [
  { icon: Layers, tint: "#ff6b4a" },
  { icon: Languages, tint: "#18a57b" },
  { icon: Globe, tint: "#f0a400" },
  { icon: BookOpen, tint: "#7a5af5" },
  { icon: ShieldCheck, tint: "#2f9bff" },
];

const stats: [string, string][] = [
  ["7", "apps, one gentle journey"],
  ["2", "languages: English & Arabic"],
  ["8", "online platform portals"],
  ["13+", "illustrated books & chapters"],
  ["100%", "sensory-friendly & ad-free"],
];

const principles = [
  { icon: Leaf, title: "Calm by design", text: "Soft colours, large targets, no flashing and no clutter. Sensory-friendly options are built in, not bolted on.", span: "lg:col-span-4" },
  { icon: Compass, title: "Predictable and visual", text: "Layouts that stay the same, picture-first screens, visual schedules and social stories.", span: "lg:col-span-2" },
  { icon: HandHeart, title: "The child leads", text: "Children tap, speak and play at their own pace. The apps follow the child.", span: "lg:col-span-2" },
  { icon: Languages, title: "Their home language", text: "English and Arabic are both first-class languages, with full right-to-left support and two languages on one tile.", span: "lg:col-span-4" },
  { icon: Handshake, title: "Grown-ups, together", text: "Parent PINs, therapist tools and private messaging keep families, teachers and therapists connected.", span: "lg:col-span-3" },
  { icon: LockKeyhole, title: "Private by default", text: "Boards and progress stay on the device wherever possible, and grown-up areas are locked behind a PIN or passcode.", span: "lg:col-span-3" },
];

const benefits = [
  { icon: Leaf, title: "Made for sensory needs", text: "Calm colours, no flashing, large targets and a Calm mode. Designed around how autistic children experience a screen." },
  { icon: Languages, title: "English & Arabic", text: "Both languages are first-class, with right-to-left layouts and English + Arabic on the same tile." },
  { icon: Smartphone, title: "Try before you download", text: "Every app page has a live, interactive demo, so you can see exactly how it works first." },
  { icon: WifiOff, title: "Works offline", text: "The Angel Talk core board works without internet, so a child can always communicate." },
  { icon: ShieldCheck, title: "Private and kid-safe", text: "Boards and progress stay on the device wherever possible. BloomLearn and Bloom Focus are ad-free." },
  { icon: Wallet, title: "Affordable", text: "BloomLearn's core features are free, and Angel Talk has no subscription lock-in." },
  { icon: Timer, title: "Ready in minutes", text: "Set up Angel Talk in about 90 seconds, or build a whole board with one spoken sentence." },
  { icon: House, title: "Home, school & therapy", text: "One family of apps that connects parents, teachers and therapists around the same child." },
];

const who = [
  { icon: HandHeart, title: "Children", text: "Autistic and non-verbal children, and children with speech delay, apraxia, Down syndrome, language or attention needs.", slugs: ["angel-talk", "bloomlearn", "bloom-focus", "angel-artic", "spell-pals", "kids-learning"] },
  { icon: Users, title: "Parents & families", text: "Set up in minutes, practise at home and see progress in plain language, in your own language.", slugs: ["angel-talk", "bloomlearn", "bloom-focus", "angel-artic", "spell-pals", "kids-learning"] },
  { icon: School, title: "Teachers & schools", text: "Classroom vocabulary, Grade 1–5 video lessons for the class projector, and progress shared with the child's team.", slugs: ["angel-talk", "bloomlearn", "nexia-bridge"] },
  { icon: Stethoscope, title: "Therapists & clinics", text: "Verb teaching, activity builders and a game studio, plus one shared record for ABA, speech and OT teams.", slugs: ["angel-talk", "bloom-focus", "nexia-bridge", "angel-artic"] },
];

const guide = [
  { q: "My child can't speak yet, or speech is delayed", a: "Picture tiles that speak, full sentences, and a board in your home language.", slug: "angel-talk" },
  { q: "My child is learning words, positions, science or math", a: "Interactive visual scenes, video-ready lessons, math stages, and 13 Grade 3 Science chapters.", slug: "bloomlearn" },
  { q: "Their therapist is working on attention and focus", a: "Adaptive focus games with heroes, guided by the therapist, played at home.", slug: "bloom-focus" },
  { q: "Our therapy team or centre needs one shared record for each child", a: "Eight role-based portals for parents, therapists, teachers, supervisors and admins.", slug: "nexia-bridge" },
  { q: "My child needs to practise tricky speech sounds", a: "A gentle five-minute daily ladder from sound to story, with a mouth guide and kind feedback.", slug: "angel-artic" },
  { q: "My child is learning to spell and read", a: "Seven spelling games and 30 picture stories that adjust to your child\u2019s level, ages 4 to 9.", slug: "spell-pals" },
  { q: "My child needs help with school subjects", a: "English, Maths and Science games for Years 1 to 6, with every question read aloud.", slug: "kids-learning" },
];

const startLabels: Record<string, string> = {
  "angel-talk": "Speech is delayed or non-verbal",
  bloomlearn: "Learning words, science & math",
  "bloom-focus": "Working on attention & focus",
  "nexia-bridge": "A team needs one shared record",
  "angel-artic": "Practising speech sounds",
  "spell-pals": "Learning to spell & read",
  "kids-learning": "School subjects, Years 1 to 6",
};

const journey = [
  { slug: "angel-talk", name: "Angel Talk & Angel Artic", verb: "Communicate", text: "Say what they need and practise tricky speech sounds." },
  { slug: "spell-pals", name: "Spell Pals", verb: "Read & Spell", text: "Spell and read with friendly guides, ages 4 to 9." },
  { slug: "bloomlearn", name: "BloomLearn & Kids Learning", verb: "Understand", text: "Calm video lessons & English, Maths and Science play." },
  { slug: "bloom-focus", name: "Bloom Focus", verb: "Focus", text: "Build attention, one playful game at a time." },
  { slug: "nexia-bridge", name: "Nexia Bridge", verb: "Connect", text: "Bring the whole team around one shared picture." },
];

const promise: [string, string][] = [
  ["No invented claims", "We never say our apps cure or treat anything. They support communication, learning and therapy."],
  ["Grown-up areas stay locked", "Settings and editing sit behind a parent PIN or passcode, so children only see their own screens."],
  ["You stay in control", "Every word, picture and plan can be edited by the adults who know the child best."],
  ["Always improving", "Tell us what your child needs. Your feedback shapes what we build next."],
];


/** Headline split into letters so each one can flip and bounce in. Words stay whole so they never break mid-word. */
const HEADLINE = ["A", "bridge", "to", "every", "child\u2019s", "voice."];
function HeadlineWords() {
  let n = 0;
  return (
    <span aria-hidden="true">
      {HEADLINE.map((w, wi) => {
        const key = w === "every";
        const word = (
          <span key={w} className={cx("hl-word inline-block whitespace-nowrap", key && "hl-key relative")}>
            {[...w].map((c, ci) => (
              <span key={ci} className={cx("hl", key && "text-[#ffe11d]")} style={{ "--n": n++ } as React.CSSProperties}>{c}</span>
            ))}
            {key && (
              <>
                <span className="hl-line squiggle" />
                <i className="spark s1" /><i className="spark s2" /><i className="spark s3" /><i className="spark s4" />
              </>
            )}
          </span>
        );
        return <span key={w}>{word}{wi < HEADLINE.length - 1 ? " " : ""}</span>;
      })}
    </span>
  );
}

export default function Home() {
  const byslug = Object.fromEntries(apps.map((a) => [a.slug, a]));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": `${siteUrl}/#org`, name: site.name, alternateName: "Hope Bridge", url: siteUrl, logo: `${siteUrl}/logo-512.png`, slogan: site.tagline, description: site.description, email: site.email, knowsAbout: ["Autism", "Augmentative and alternative communication", "Speech and language development", "Special education", "Token economy"] },
            { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: site.name, description: site.description, publisher: { "@id": `${siteUrl}/#org` }, inLanguage: "en" },
            ...apps.map((a) => ({
              "@type": "SoftwareApplication",
              name: a.name,
              url: `${siteUrl}/apps/${a.slug}`,
              description: a.summary,
              applicationCategory: "EducationalApplication",
              operatingSystem: a.platforms.join(", "),
              inLanguage: a.languages,
              publisher: { "@id": `${siteUrl}/#org` },
            })),
          ],
        }}
      />
      {/* ───────────── Hero (Centered layout + phones bridging hero & content) ───────────── */}
      <section className="relative isolate overflow-hidden bg-bg pt-24 pb-10 sm:pt-28 lg:pt-28">
        {/* Top sky & clouds backdrop covering hero copy, CTAs, and top half of the phones */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[74%] sm:h-[76%]">
          <Image
            src="/hero-sky-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            quality={70}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-b from-[#0b7ec4]/35 via-[#0b7ec4]/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-bg to-transparent" />
        </div>

        <Container>
          {/* Centered Hero Copy — height tied to the viewport so the phones always peek in ~half at the fold */}
          <div className="flex min-h-[calc(100svh-440px)] flex-col justify-center sm:min-h-[calc(100svh-460px)]">
          <div className="relative z-10 mx-auto max-w-[780px] text-center">
            <h1 aria-label="A bridge to every child's voice." className={cx(h1Class, "hl-h1", "mx-auto text-white drop-shadow-[0_2px_16px_rgb(10_55_95/0.35)]")}>
              <HeadlineWords />
            </h1>
            <p className={cx(leadClass, "hi hi-lead mx-auto mt-5 max-w-[620px] text-white drop-shadow-[0_2px_12px_rgb(10_45_80/0.45)]")}>
              Hope Bridge Digital makes gentle, family-first apps that help autistic children and children with speech, language
              and attention needs <strong className="font-extrabold text-white">communicate, understand and focus</strong>, at home,
              at school and in therapy.
            </p>
            <div className="hi hi-cta mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="#apps" variant="white">
                Explore our apps
              </ButtonLink>
              <ButtonLink href="/apps/angel-talk#try" variant="primary">
                <Volume2 size={17} aria-hidden="true" /> Hear a live demo
              </ButtonLink>
            </div>
          </div>
          </div>

          {/* Interactive 3D Device Showcase bridging the sky hero and lower section */}
          <div className="mt-2 sm:mt-4">
            <HeroDeviceShowcase />
          </div>
        </Container>
      </section>

      {/* ───────────── Marquee Ticker ───────────── */}
      <div className="group/ticker relative z-20 overflow-hidden border-y border-line bg-surface/70 py-4 backdrop-blur-sm sm:py-5">
        <div
          className={cx(
            "flex motion-safe:w-max motion-safe:animate-marquee motion-safe:[animation-duration:46s] motion-safe:group-hover/ticker:[animation-play-state:paused] calm:w-full calm:animate-none",
            "[mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)]"
          )}
        >
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-label={duplicate ? undefined : "Languages and people we serve"}
              aria-hidden={duplicate || undefined}
              className={cx(
                "flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4 calm:w-full calm:flex-wrap calm:justify-center calm:pr-0",
                duplicate && "motion-reduce:hidden calm:hidden"
              )}
            >
              {tickerItems.map(({ label, icon: Icon, tint }, index) => (
                <li
                  key={label}
                  style={{ backgroundColor: `color-mix(in srgb, ${tint} 16%, var(--color-surface))` }}
                  className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full py-2 pr-5 pl-2 font-display text-[1.15rem] text-ink ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 sm:text-[1.3rem]"
                >
                  <span style={{ backgroundColor: tint }} className="grid size-8 place-items-center rounded-full text-white">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <span lang={index === 1 ? "ar" : undefined} dir={index === 1 ? "rtl" : undefined}>{label}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ───────────── Numbers ───────────── */}
      <div className="w-full px-3 py-14 sm:px-8 md:py-20 lg:px-[80px]">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {stats.map(([n, l], i) => {
            const { icon: Icon, tint } = statStyles[i % statStyles.length];
            return (
              <Reveal
                key={l}
                delay={i * 70}
                className="group relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-[2rem] p-5 text-center transition duration-500 hover:-translate-y-1 hover:shadow-lift last:col-span-2 sm:p-6 sm:last:col-span-1"
                style={{ backgroundColor: `color-mix(in srgb, ${tint} 13%, var(--color-surface))` }}
              >
                <span aria-hidden="true" style={{ backgroundColor: `color-mix(in srgb, ${tint} 22%, transparent)` }} className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full blur-2xl" />
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: tint }}
                  className="relative mb-4 grid size-12 place-items-center rounded-2xl text-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                >
                  <Icon size={22} />
                </span>
                <dt className="sr-only">{l}</dt>
                <dd className="relative font-display text-[clamp(2.4rem,3.9vw,3.4rem)] leading-none tabular-nums text-ink">
                  <AnimatedCounter value={n} />
                </dd>
                <dd className="relative mt-3 max-w-[18ch] text-[0.95rem] leading-snug font-bold text-ink-soft">{l}</dd>
                <span aria-hidden="true" style={{ backgroundColor: tint }} className="absolute inset-x-8 bottom-0 h-1.5 rounded-t-full opacity-70 transition-all duration-500 group-hover:inset-x-4 group-hover:opacity-100" />
              </Reveal>
            );
          })}
        </dl>
      </div>

      {/* ───────────── Apps ───────────── */}
      <Section id="apps" tone="alt">
        <Container>
          <SectionHead size="xl" index="01" kicker="Our apps" title={<>Seven apps. <span className={emClass}>One gentle</span> journey.</>}>
            Each app solves a different everyday challenge, and all of them share the same calm, child-first design.
          </SectionHead>
          <AppShowcase apps={apps} />
        </Container>
      </Section>

      {/* ───────────── Shop ───────────── */}
      <Section id="shop">
        <Container className="-mt-6 md:-mt-10">
          <SectionHead size="xl" index="02" kicker="Books &amp; printables" title={<>Tools for <span className={emClass}>token economy</span> and calm routines</>}>
            eBooks, printables and token economy kits made by our team. Add them to your cart, pay securely with PayPal and download straight away.
          </SectionHead>
          <Shop limit={4} />
        </Container>
      </Section>

      {/* ───────────── Benefits ───────────── */}
      <Section id="benefits">
        <Container>
          <Reveal className="mx-auto mb-8 text-center md:mb-10">
            <Kicker index="03">Why choose us</Kicker>
            <h2 className={cx(h2Class, "md:whitespace-nowrap")}>
              What you get with <span className={emClass}>Hope Bridge</span>
            </h2>
            <p className={cx(leadClass, "mx-auto mt-5 max-w-[760px] text-balance")}>
              Every app is built around the same promises, so whichever one you choose, your child gets the same care.
            </p>
          </Reveal>
          <Reveal className="mb-12 flex flex-wrap justify-center gap-3 md:mb-14">
            <ButtonLink href="#apps">Choose your app</ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Ask for early access
            </ButtonLink>
          </Reveal>
        </Container>
        {/* Full-bleed grid: an 80px gap on desktop (smaller on tablet and phone) to the screen edges */}
        <div className="w-full px-3 sm:px-8 lg:px-[80px]">
          <WhyUsBento />
        </div>
      </Section>

      {/* ───────────── Finder ───────────── */}
      <Section id="start">
        <Container>
          <Reveal className="mx-auto mb-10 max-w-[780px] text-center md:mb-14">
            <Kicker index="04">Where to start</Kicker>
            <h2 className={h2Class}>
              Find the right app <span className={emClass}>for your child</span>
            </h2>
            <p className={cx(leadClass, "mx-auto mt-5 max-w-[620px]")}>
              Start with the need, not the app. Each path leads to the tool built for it.
            </p>
          </Reveal>
          <Reveal>
            <StartWhere
              items={guide.map((g) => {
                const a = byslug[g.slug];
                return {
                  slug: a.slug,
                  name: a.name,
                  accent: a.accent,
                  label: startLabels[g.slug],
                  q: g.q,
                  a: g.a,
                  mark: <AppMark app={a} />,
                };
              })}
            />
          </Reveal>
        </Container>
      </Section>

      {/* ───────────── Manifesto + approach (light mint) ───────────── */}
      <Section id="approach" tone="alt">
        <Container>
          <Approach
            principles={[
              ["leaf", 0],
              ["compass", 1],
              ["hand", 2],
              ["languages", 3],
              ["handshake", 4],
              ["lock", 5],
            ].map(([icon, i]) => ({ icon: icon as "leaf", title: principles[i as number].title, text: principles[i as number].text }))}
          />
        </Container>
      </Section>

      {/* ───────────── Journey ───────────── */}
      <Section>
        <Container>
          <SectionHead index="06" kicker="One family of apps" title={<>From first words to <span className={emClass}>focused learning</span></>}>
            Explore the tools that fit your child, family or team.
          </SectionHead>
          <div className="-mt-4 md:-mt-8 lg:-mt-12">
          <JourneyPath
            items={journey.map((j) => {
              const a = byslug[j.slug];
              return { slug: a.slug, name: j.name ?? a.name, accent: a.accent, verb: j.verb, text: j.text, mark: <AppMark app={a} size="lg" /> };
            })}
          />
          </div>
        </Container>
      </Section>

      {/* ───────────── Who ───────────── */}
      <Section id="who" tone="alt">
        <Container className="-mt-10 md:-mt-16">
          <SectionHead size="line" index="07" kicker="Who we serve" title={<>For the child, and <span className={emClass}>everyone</span> who helps them</>} />
          <WhoAccordion
            items={who.map((w, i) => ({
              key: (["children", "parents", "teachers", "therapists"] as const)[i],
              title: w.title,
              label: ["For children", "For families", "For schools", "For clinics"][i],
              text: w.text,
              bg: ["#fde1f8", "#7dffd0", "#fdeeb4", "#b3fbff"][i],
              chips: w.slugs.map((sl) => ({ slug: sl, name: byslug[sl].name, accent: byslug[sl].accent })),
            }))}
          />
        </Container>
      </Section>

      {/* ───────────── Promise ───────────── */}
      <Section id="promise">
        <Container>
          <SectionHead
            size="xl"
            index="08"
            kicker="Our promise"
            className="mb-8 md:mb-10"
            title={
              <>
                Honest technology for families <span className={cx(emClass, "inline-block")}>who trust us</span>
              </>
            }
          >
            Click any bubble or card to explore the standards we hold ourselves to on every screen.
          </SectionHead>
          <PromiseShowcase items={promise.map(([title, description]) => ({ title, description }))} />
        </Container>
      </Section>

      {/* ───────────── Community reviews ───────────── */}
      <Section id="reviews">
        <Container>
          <SectionHead
            size="xl"
            index="09"
            kicker="Reviews and ratings"
            className="mb-8 md:mb-10"
            title={<>Reviews &amp; ratings. <span className={emClass}>Across our apps and books.</span></>}
          >
            Review cards for families, professionals, clinics and readers.
          </SectionHead>
          <ReviewsSection />
        </Container>
      </Section>

      {/* ───────────── Contact ───────────── */}
      <Section id="contact" tone="alt" className="isolate overflow-hidden">
        <ContactDecorations />
        <Container>
          <SectionHead
            size="xl"
            index="10"
            kicker="Contact"
            className="mb-2 md:mb-4"
            title={
              <>
                We&apos;d love to <span className={emClass}>hear from you</span>
              </>
            }
          />
          <ContactEnvelope />
        </Container>
      </Section>
    </>
  );
}
