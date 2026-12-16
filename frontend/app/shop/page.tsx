import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, emClass, h1Class } from "@/components/ui";
import { ShopCatalog } from "@/components/ShopCatalog";
import { platforms, storeLinks } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop: eBooks, printables & token kits",
  alternates: { canonical: "/shop" },
  description: "Grammar e-books, print-and-play story books, token economy kits and bundles from Hope Bridge Digital, for home, school and therapy.",
};

export default function ShopPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-bg bg-grid-kid pt-32 pb-12 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 size-[560px] rounded-full bg-gold/25 blur-[120px]" />
          <div className="absolute bottom-0 -left-40 size-[440px] rounded-full bg-[#7dffd0]/30 blur-[120px]" />
        </div>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-7 inline-flex items-center rounded-full border border-line bg-surface/90 px-4 py-1.5 text-xs font-bold text-muted shadow-xs">
            <Link href="/" className="no-underline transition hover:text-ink">Home</Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-ink">Shop</span>
          </nav>
          <h1 className={h1Class}>
            Books &amp; <span className={emClass}>printables</span>
          </h1>
          <p className="mt-4 max-w-[640px] text-lg font-semibold text-ink-soft">
            Print-and-play story books that teach little words, plus token economy tools, made by our team. Add them to your cart, pay securely with PayPal and download straight away. Free downloads need only your name and email.
          </p>
          {storeLinks.length > 0 && <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-sm font-extrabold">Also on</span>
            {storeLinks.map((k) => (
              <a key={k} href={platforms[k].storeUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-[#10201f] px-4 py-1.5 text-sm font-extrabold no-underline shadow-[3px_3px_0_#10201f] transition hover:-translate-y-0.5" style={{ background: platforms[k].color, color: platforms[k].ink }}>
                {platforms[k].name}
              </a>
            ))}
          </div>}
        </Container>
      </section>
      <Section className="pt-6!">
        <Container>
          <ShopCatalog />
        </Container>
      </Section>
    </div>
  );
}
