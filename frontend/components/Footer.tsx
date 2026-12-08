import Link from "next/link";
import { ArrowUp, ArrowUpRight, Globe, HeartHandshake, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { apps } from "@/lib/apps";
import { site } from "@/lib/site";
import { Brand } from "./Brand";
import { NewsletterForm } from "./NewsletterForm";
import { LazyBg } from "./LazyBg";
import { ButtonLink, Container } from "./ui";

const linkClass = "text-white/70 no-underline transition hover:text-[#ffe45e]";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "Who it's for",
    links: [
      ["Parents & families", "/#who"],
      ["Teachers & schools", "/#who"],
      ["Therapists & clinics", "/#who"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/about"],
      ["Our approach", "/#approach"],
      ["Our promise", "/#promise"],
      ["Contact", "/#contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer
      style={{
        backgroundImage:
          "radial-gradient(1200px 520px at 12% -10%, rgb(255 143 177 / 0.22), transparent 60%), radial-gradient(1000px 480px at 88% 0%, rgb(125 255 208 / 0.16), transparent 60%), linear-gradient(180deg, #0f3b40 0%, #0a2a2e 100%)",
      }}
      className="relative overflow-hidden bg-[#0a2a2e] text-white"
    >
      {/* soft twinkling dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(255_255_255/0.28)_1.2px,transparent_1.6px)] [background-size:46px_46px] [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[56rem] -translate-x-1/2 rounded-full bg-[#ffe45e]/15 blur-[120px]" />

      <Container className="relative">
        {/* Closing statement + Newsletter on same row */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-14 lg:flex-row lg:items-end lg:py-18">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-[#ffe45e]">
              <Sparkles size={13} aria-hidden="true" />
              Built for autistic children &amp; their families
            </span>
            <h2 className="max-w-[600px] text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] tracking-[0.01em] text-white">
              Every child has something to say. <span className="text-[#ff8a6b]">Let&apos;s help them say it.</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-end gap-3 sm:flex-nowrap sm:gap-4">
            <NewsletterForm />
            <ButtonLink href="/#contact" variant="primary" className="shrink-0">
              Start a conversation
            </ButtonLink>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 min-[440px]:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="min-[440px]:col-span-2 md:col-span-1">
            <Brand onDark size="lg" className="mb-4" />
            <p className="mb-4 max-w-[320px] text-sm leading-relaxed text-white/70">{site.tagline}</p>
            <a href={`mailto:${site.email}`} className={`${linkClass} inline-flex items-center gap-2 text-sm font-semibold [overflow-wrap:anywhere]`}>
              <Mail size={16} className="text-[#ff8a6b]" aria-hidden="true" /> {site.email}
            </a>

            {/* Trust highlights */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-bold text-white/85">
                <ShieldCheck size={12} className="text-[#7dffd0]" aria-hidden="true" />
                Zero ads
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-bold text-white/85">
                <Globe size={12} className="text-[#ffe45e]" aria-hidden="true" />
                English &amp; العربية
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-bold text-white/85">
                <HeartHandshake size={12} className="text-[#ff8a6b]" aria-hidden="true" />
                Sensory-safe
              </span>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-[0.74rem] font-extrabold uppercase tracking-[0.2em] text-white/45">Our apps</h4>
            <ul className="grid gap-3">
              {apps.map((a) => (
                <li key={a.slug}>
                  <Link href={`/apps/${a.slug}`} className={`${linkClass} group inline-flex items-center gap-2 font-semibold`}>
                    <span aria-hidden="true" style={{ backgroundColor: a.accent }} className="size-2 shrink-0 rounded-full" />
                    <span>{a.name}</span>
                    <ArrowUpRight size={14} className="opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-[0.74rem] font-extrabold uppercase tracking-[0.2em] text-white/45">{col.title}</h4>
              <ul className="grid gap-3">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className={`${linkClass} font-semibold`}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7 text-[0.84rem] text-white/65">
          <p>© {new Date().getFullYear()} {site.name}. Made with care for every child.</p>
          <nav aria-label="Policies" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className={linkClass}>Privacy</Link>
            <Link href="/terms" className={linkClass}>Terms</Link>
            <Link href="/refunds" className={linkClass}>Refunds</Link>
          </nav>
          <a
            href="#main"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-xs font-extrabold tracking-wide text-white no-underline backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ffe45e]/80 hover:bg-[#ffe45e] hover:text-[#1b3b3f] hover:shadow-[0_10px_24px_-6px_rgba(255,228,94,0.45)] active:scale-95"
          >
            <span>Back to top</span>
            <span className="grid size-5 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#1b3b3f]/10">
              <ArrowUp size={12} strokeWidth={2.5} aria-hidden="true" />
            </span>
          </a>
        </div>
      </Container>

      {/* Oversized wordmark, filled with the forest illustration */}
      <LazyBg
        src="/footer-forest.jpg"
        style={{ backgroundSize: "cover", backgroundPosition: "50% 62%" }}
        className="pointer-events-none mt-[3vw] -mb-[0.2em] origin-bottom bg-clip-text text-center font-display text-[17.2vw] leading-[0.95] font-normal tracking-[0.005em] whitespace-nowrap text-transparent select-none [transform:scaleY(1.18)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]"
      >
        Hope Bridge
      </LazyBg>
    </footer>
  );
}
