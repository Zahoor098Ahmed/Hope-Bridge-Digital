import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, emClass, h1Class, leadClass, cx } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { apps } from "@/lib/apps";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  alternates: { canonical: "/about" },
  description:
    "Who Hope Bridge Digital is: calm apps, e-books, printables and token economy kits for autistic children and their families, teachers and therapists.",
};

const faqs: [string, string][] = [
  ["What is Hope Bridge Digital?", "Hope Bridge Digital makes calm, family-first apps and learning materials for autistic children and children with speech, language and attention needs, to use at home, at school and in therapy."],
  ["Who are the apps and books for?", "Autistic and non-verbal children, and children with speech delay, apraxia, Down syndrome, language or attention needs. Parents, teachers, therapists and clinics use them with the child."],
  ["What can I get in the shop?", "Interactive e-books, print-and-play printables, token economy kits and bundles. You pay with PayPal and download your files after payment."],
  ["Which languages do you support?", "English and Arabic are both supported in our apps, with right-to-left layouts for Arabic. Each app page lists its languages."],
  ["Can I use the apps now?", "The App Store and Google Play releases are coming soon. Every app page has a live demo you can try in your browser."],
  ["Do your apps treat or cure autism?", "No. We never say our apps cure or treat anything. They support communication, learning and therapy."],
];

const card = "rounded-[1.6rem] border border-line bg-surface p-6 shadow-xs sm:p-7";

export default function AboutPage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "AboutPage", url: `${siteUrl}/about`, name: `About ${site.name}`, about: { "@id": `${siteUrl}/#org` } },
            { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ],
        }}
      />
      <section className="relative isolate overflow-hidden bg-bg bg-grid-kid pt-32 pb-12 sm:pt-36">
        <Container>
          <h1 className={h1Class}>
            About <span className={emClass}>Hope Bridge</span> Digital
          </h1>
          <p className={cx(leadClass, "mt-5 max-w-[720px]")}>
            {site.tagline} We build calm, sensory-friendly apps and learning materials that help autistic children and children with
            speech, language and attention needs communicate, understand and focus.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <h2 className="mb-6 text-3xl">Our apps</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {apps.map((a) => (
              <li key={a.slug} className={card}>
                <h3 className="text-xl">
                  <Link href={`/apps/${a.slug}`}>{a.name}</Link>
                </h3>
                <p className="mt-2 text-sm font-semibold text-ink-soft">{a.tagline}</p>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 mb-4 text-3xl">Books, printables and token kits</h2>
          <p className="max-w-[720px] text-ink-soft [&_a]:font-bold [&_a]:underline">
            Our <Link href="/shop">shop</Link> has grammar e-books and printables, token economy kits for positive routines, and bundles.
          </p>

          <h2 className="mt-16 mb-6 text-3xl">Common questions</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map(([q, a]) => (
              <div key={q} className={card}>
                <h3 className="text-lg">{q}</h3>
                <p className="mt-2 text-ink-soft">{a}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 mb-4 text-3xl">Contact</h2>
          <p className="text-ink-soft [&_a]:font-bold [&_a]:underline">
            Write to <a href={`mailto:${site.email}`}>{site.email}</a> or use the <Link href="/#contact">contact form</Link>.
          </p>
        </Container>
      </Section>
    </div>
  );
}
