import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container, Section, SectionHead, emClass, h1Class } from "@/components/ui";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard } from "@/components/Shop";
import { Reveal } from "@/components/Reveal";
import { detailsOf, isTokenEconomy, matchesBundleFilter } from "@/lib/products";
import { JsonLd } from "@/components/JsonLd";
import { siteUrl } from "@/lib/site";
import { getCatalog, publicProduct } from "@/lib/server/catalog";

type Props = { params: Promise<{ slug: string }> };

// Rendered on request so products added or edited in the admin panel show up immediately.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getCatalog()).find((x) => x.id === slug && x.active);
  if (!p) return {};
  // A book and its printable share a name, so the type keeps their Google titles apart.
  const title = /e-?book|printable|bundle|kit|pack/i.test(p.title) || p.type === "Token Economy" ? p.title : `${p.title} (${p.type})`;
  return { title, description: p.blurb, alternates: { canonical: `/shop/${p.id}` }, openGraph: { title: `${p.title} | Hope Bridge Digital`, description: p.blurb, url: `/shop/${p.id}`, type: "website", ...(p.image ? { images: [p.image] } : {}) }, twitter: { card: "summary_large_image", title: p.title, description: p.blurb } };
}

const steps = [
  ["Pay with PayPal", "Add it to your cart and check out securely. No account needed."],
  ["Download instantly", "Your download link appears right after payment and is also sent by email."],
  ["Print and start", "Print at home or school, follow the quick-start guide and begin."],
];
const screenSteps = [
  ["Pay with PayPal", "Add the e-book to your cart and check out securely. No account needed."],
  ["Download and unzip", "Your download link appears right after payment and is also sent by email."],
  ["Open and read together", "Double-click the file to open it in your browser. Read each page, then tap or drag the right word."],
];
const bundleSteps = [
  ["Add the bundle to your cart", "Check out securely with PayPal."],
  ["Download your files", "Open your download link after checkout."],
  ["Unzip and explore", "Open the included files to start using the resources."],
];
const freeSteps = [
  ["Enter your name and email", "No payment and no account needed."],
  ["Download instantly", "Your download page opens straight away."],
  ["Open and start", "Open the file, then print it or read it together."],
];
const tints = ["#fde1f8", "#b3fbff", "#fdeeb4", "#e4deff", "#ffdcc7"];

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const all = (await getCatalog()).filter((x) => x.active);
  const found = all.find((x) => x.id === slug);
  if (!found) notFound();
  const p = publicProduct(found);
  const d = detailsOf(p);
  const isBundle = p.type === "Bundle";
  const isTokenKit = p.look === "flat" && isTokenEconomy(p);
  const formatLabel = isBundle && matchesBundleFilter(p, "ebooks") ? "E-book bundle" : isBundle && matchesBundleFilter(p, "printables") ? "Printable bundle" : p.type;
  const related = all.map(publicProduct).filter((x) => {
    if (x.id === p.id || x.id === p.paper?.twin) return false;
    if (x.paper && x.paper.alt !== !!p.paper?.alt) return false; // keep to one paper size
    if (p.type === "Bundle" || x.type === "Bundle") return x.type === p.type;
    return x.type === p.type || x.featured;
  }).slice(0, 4);

  const img = p.image ? (p.image.startsWith("http") ? p.image : `${siteUrl}${p.image}`) : undefined;
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [["Home", siteUrl], ["Shop", `${siteUrl}/shop`], [p.title, `${siteUrl}/shop/${p.id}`]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.title,
          description: p.blurb,
          url: `${siteUrl}/shop/${p.id}`,
          ...(img ? { image: img } : {}),
          brand: { "@type": "Brand", name: "Hope Bridge Digital" },
          offers: { "@type": "Offer", price: p.price.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock", url: `${siteUrl}/shop/${p.id}` },
        }}
      />
      <section className="relative isolate overflow-hidden bg-bg bg-grid-kid pt-32 pb-16 sm:pt-36 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 size-[560px] rounded-full opacity-40 blur-[120px]" style={{ background: p.bg }} />
        </div>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 inline-flex items-center rounded-full border border-line bg-surface/90 px-4 py-1.5 text-xs font-bold text-muted shadow-xs">
            <Link href="/" className="no-underline transition hover:text-ink">Home</Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/shop" className="no-underline transition hover:text-ink">Shop</Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-ink">{p.title}</span>
          </nav>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
            <ProductGallery p={p} previews={d.previews} />
            <div className="grid min-w-0 gap-6">
              <div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-full border-2 border-[#10201f] bg-white px-3 py-1 text-xs font-extrabold tracking-wide uppercase">{formatLabel}</span>
                  {p.badge && <span className="rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-3 py-1 text-xs font-extrabold">{p.badge}</span>}
                </div>
                <h1 className={h1Class + " !text-[clamp(2rem,4vw,3.4rem)]"}>{p.title}</h1>
                <p className="mt-3 text-lg font-semibold text-ink-soft">{d.description}</p>
                <p className="mt-3 text-sm font-bold text-ink-soft">{p.pages} · {p.format}</p>
                {p.paper && all.some((x) => x.id === p.paper?.twin) && (
                  <nav aria-label="Paper size" className="mt-3 flex flex-wrap items-center gap-2 text-sm font-extrabold">
                    <span>Paper size:</span>
                    {(p.paper.alt ? [p.paper.twin, p.id] : [p.id, p.paper.twin]).map((id) => (
                      <Link key={id} href={`/shop/${id}`} replace scroll={false} aria-current={id === p.id ? "page" : undefined} className={`rounded-full border-2 border-[#10201f] px-4 py-1.5 transition hover:-translate-y-0.5 ${id === p.id ? "bg-[#ffe45e] shadow-[3px_3px_0_#10201f]" : "bg-white"}`}>
                        {all.find((x) => x.id === id)?.paper?.size}
                      </Link>
                    ))}
                  </nav>
                )}
              </div>
              <ProductBuy p={p} />
            </div>
          </div>
        </Container>
      </section>

      {p.facts && p.facts.length > 0 && (
        <section aria-label="At a glance" className="relative z-10 -mt-6 pb-4">
          <Container>
            <ul className={`grid gap-4 ${p.facts.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2 lg:grid-cols-3"}`}>
              {p.facts.map((f, i) => (
                <Reveal key={f.l} delay={i * 70}>
                  <li className="rounded-[24px] border-2 border-[#10201f] p-5 text-center shadow-[4px_4px_0_#10201f]" style={{ background: tints[i % tints.length], rotate: i % 2 ? "0.8deg" : "-0.8deg" }}>
                    <b className="block font-display text-[clamp(2rem,4vw,3rem)] leading-none">{f.v}</b>
                    <span className="mt-1.5 block text-sm font-extrabold">{f.l}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {p.words && p.words.length > 0 && (
        <Section>
          <Container>
            <SectionHead kicker={isTokenKit ? "Inside the kit" : p.id.includes("punctuation-") ? "Mark inside" : "Words inside"} title={isTokenKit ? <>Five levels that <span className={emClass}>grow with your child</span></> : p.id.includes("punctuation-") ? <>The mark <span className={emClass}>your child learns</span></> : <>The little words <span className={emClass}>your child learns</span></>} />
            <Reveal>
              <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
                {p.words.map((w, i) => (
                  <li key={w} className="rounded-full border-2 border-[#10201f] px-5 py-2 font-display text-xl shadow-[3px_3px_0_#10201f] transition hover:-translate-y-1 hover:rotate-2" style={{ background: tints[i % tints.length], rotate: `${((i % 5) - 2) * 0.8}deg` }}>{w}</li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </Section>
      )}

      {isTokenKit && (
        <Section tone="alt">
          <Container>
            <SectionHead kicker="Real pages" title={<>Print, cut and <span className={emClass}>laminate</span></>} />
            <ol className="grid gap-6 md:grid-cols-3">
              {([[2, "1", "Pick a board", "Boards for 3, 5 and 10 tokens, two per page, so one sheet makes two boards."], [3, "2", "Cut the tokens", "Cute tokens to earn and place on the board. Laminate and add velcro dots."], [4, "3", "Choose rewards", "Sixteen reward cards, twelve pictured and four blank for your own ideas."]] as const).map(([idx, n, t, x], i) => (
                <Reveal key={n} delay={i * 90}>
                  <li className="relative h-full overflow-hidden rounded-[26px] border-2 border-[#10201f] bg-white shadow-[4px_4px_0_#10201f]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/shop/${p.id}/${idx}.jpg?v=4`} alt={`${t}: a page from ${p.title}`} loading="lazy" decoding="async" className="aspect-[4/3] w-full border-b-2 border-[#10201f] object-cover object-top" />
                    <div className="p-5" style={{ background: tints[i] }}>
                      <h3 className="flex items-center gap-2.5 font-display text-xl"><span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-[#ff6b4a] text-base text-white">{n}</span>{t}</h3>
                      <p className="mt-1 font-medium text-[#1b3b3f]">{x}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </Container>
        </Section>
      )}

      {(p.type === "Printable" || p.type === "Token Economy") && p.look !== "flat" && p.words && p.words.length > 0 && (
        <Section tone="alt">
          <Container>
            <SectionHead kicker="Inside the book" title={<>Real pages, <span className={emClass}>ready to print</span></>} />
            <ol className="grid gap-6 md:grid-cols-3">
              {([[3, "1", "Read and pick", "Read the short story page, then choose the right word card from the strip."], [4, "2", "Stick it in", "Press the card onto the blank with a velcro dot. Read the whole sentence together."], [2, "3", "Guide the grown-up", "Setup steps, easier and harder tips and the answers are all on the grown-ups page."]] as const).map(([idx, n, t, x], i) => (
                <Reveal key={n} delay={i * 90}>
                  <li className="relative h-full overflow-hidden rounded-[26px] border-2 border-[#10201f] bg-white shadow-[4px_4px_0_#10201f]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/shop/${p.id}/${idx}.jpg?v=4`} alt={`${t}: a page from ${p.title}`} loading="lazy" decoding="async" className="aspect-[1263/893] w-full border-b-2 border-[#10201f] object-cover" />
                    <div className="p-5" style={{ background: tints[i] }}>
                      <h3 className="flex items-center gap-2.5 font-display text-xl"><span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-[#ff6b4a] text-base text-white">{n}</span>{n === "3" && /^grammar-(nouns|punctuation)-/.test(p.id) ? "Cut out the cards" : t}</h3>
                      <p className="mt-1 font-medium text-[#1b3b3f]">{n === "3" && /^grammar-(nouns|punctuation)-/.test(p.id) ? "Thirty cards in total, three for every fill-in page. The setup steps are printed on the same sheet." : x}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </Container>
        </Section>
      )}

      <Section tone="alt">
        <Container className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[28px] border-2 border-[#10201f] bg-[#7dffd0] p-6 shadow-[5px_5px_0_#10201f] sm:p-8">
              <h2 className="mb-5 text-2xl sm:text-3xl">What&apos;s <span className={emClass}>inside</span></h2>
              <ul className="grid gap-3">
                {d.includes.map((t) => (
                  <li key={t} className="flex items-start gap-3 font-bold">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-white"><Check size={13} strokeWidth={3.4} /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full rounded-[28px] border-2 border-[#10201f] bg-[#fde1f8] p-6 shadow-[5px_5px_0_#10201f] sm:p-8">
              <h2 className="mb-5 text-2xl sm:text-3xl">Who it&apos;s <span className={emClass}>for</span></h2>
              <ul className="grid gap-3">
                {d.forWho.map((t, i) => (
                  <li key={t} className="flex items-center gap-3 rounded-2xl border-2 border-[#10201f] bg-white px-4 py-3 font-bold shadow-[3px_3px_0_#10201f]">
                    <span className="font-display text-lg">{String(i + 1).padStart(2, "0")}</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead kicker="How it works" title={isBundle ? <>How to <span className={emClass}>use your bundle</span></> : p.look === "screen" ? <>{p.price === 0 ? "From download to" : "From checkout to"} <span className={emClass}>story time</span></> : <>{p.price === 0 ? "From download to" : "From checkout to"} <span className={emClass}>your fridge door</span></>} />
          <ol className="grid gap-6 md:grid-cols-3">
            {(p.price === 0 ? freeSteps : p.type === "Bundle" ? bundleSteps : p.look === "screen" ? screenSteps : steps).map(([t, x], i) => (
              <Reveal key={t} delay={i * 90}>
                <li className="relative h-full rounded-[26px] border-2 border-[#10201f] p-6 pt-9 shadow-[4px_4px_0_#10201f]" style={{ background: tints[i] }}>
                  <span className="absolute -top-4 left-5 grid size-10 place-items-center rounded-full border-2 border-[#10201f] bg-[#ff6b4a] font-display text-lg text-white">{i + 1}</span>
                  <h3 className="mb-1.5 font-display text-xl">{t}</h3>
                  <p className="font-medium text-[#1b3b3f]">{x}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="alt">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead align="left" kicker="FAQ" title={<>Good to <span className={emClass}>know</span></>} className="lg:mb-0" />
          <div className="grid gap-3">
            {d.faq.map((f, i) => (
              <details key={f.q} style={{ backgroundColor: tints[i % tints.length] }} className="group rounded-[22px] border-2 border-[#10201f] px-6 text-[#10201f] shadow-[4px_4px_0_#10201f]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.15rem] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-[#10201f] bg-white text-lg transition group-open:rotate-45">+</span>
                </summary>
                <p className="motion-safe:animate-swap-in pb-5 font-medium text-[#1b3b3f]">{p.price === 0 ? f.a.replace(/After checkout/g, "After you enter your name and email") : f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead kicker="You may also like" title={<>More from the <span className={emClass}>shop</span></>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((x, i) => <ProductCard key={x.id} p={x} i={i} on />)}
          </div>
        </Container>
      </Section>
    </div>
  );
}
