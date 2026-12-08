import Link from "next/link";
import { Container, Section, h1Class } from "@/components/ui";
import { site } from "@/lib/site";

export type LegalSection = [heading: string, paragraphs: string[]];

/** Shared layout for the privacy, terms and refund pages. */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <div>
      <section className="bg-bg bg-grid-kid pt-32 pb-10 sm:pt-36">
        <Container>
          <h1 className={h1Class}>{title}</h1>
          <p className="mt-5 max-w-[720px] text-lg text-ink-soft">{intro}</p>
          <p className="mt-3 text-sm font-bold text-ink-soft">Last updated: December 2026</p>
        </Container>
      </section>
      <Section>
        <Container>
          <div className="max-w-[720px]">
            {sections.map(([heading, paragraphs]) => (
              <section key={heading} className="mb-9">
                <h2 className="mb-3 text-2xl">{heading}</h2>
                {paragraphs.map((p) => (
                  <p key={p} className="mb-3 text-ink-soft">{p}</p>
                ))}
              </section>
            ))}
            <h2 className="mb-3 text-2xl">Contact us</h2>
            <p className="text-ink-soft [&_a]:font-bold [&_a]:underline">
              Write to <a href={`mailto:${site.email}`}>{site.email}</a> or use the <Link href="/#contact">contact form</Link>.
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
