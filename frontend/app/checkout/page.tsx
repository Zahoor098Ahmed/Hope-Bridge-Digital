import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, emClass, h1Class } from "@/components/ui";
import { CheckoutView } from "@/components/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Pay securely with PayPal and download your Hope Bridge Digital eBooks and printables straight away.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-bg bg-grid-kid pt-32 pb-8 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 size-[520px] rounded-full bg-gold/25 blur-[120px]" />
          <div className="absolute bottom-0 -left-40 size-[420px] rounded-full bg-[#7dffd0]/30 blur-[120px]" />
        </div>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 inline-flex items-center rounded-full border border-line bg-surface/90 px-4 py-1.5 text-xs font-bold text-muted shadow-xs">
            <Link href="/" className="no-underline transition hover:text-ink">Home</Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/shop" className="no-underline transition hover:text-ink">Shop</Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-ink">Checkout</span>
          </nav>
          <h1 className={h1Class + " !text-[clamp(2.2rem,5vw,4rem)]"}>
            Almost <span className={emClass}>there</span>
          </h1>
        </Container>
      </section>
      <Section className="pt-6!">
        <Container>
          <CheckoutView />
        </Container>
      </Section>
    </div>
  );
}
