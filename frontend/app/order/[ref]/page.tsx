import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, LinkIcon, Mail } from "lucide-react";
import { Container, Section, emClass, h1Class } from "@/components/ui";
import { priceLabel } from "@/lib/products";
import { site } from "@/lib/site";
import { getDb } from "@/lib/server/db";
import { readLinkToken } from "@/lib/server/auth";
import { downloadLink, getCatalog } from "@/lib/server/catalog";
import { DownloadReviewPopup } from "@/components/DownloadReviewPopup";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Your order", robots: { index: false, follow: false } };

type Props = { params: Promise<{ ref: string }>; searchParams: Promise<{ t?: string }> };

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-[560px] rounded-[28px] border-2 border-[#10201f] bg-white p-8 text-center shadow-[6px_6px_0_#10201f]">
      <h2 className="font-display text-3xl">{title}</h2>
      <p className="mt-2 font-semibold text-ink-soft">{text}</p>
      <Link href="/shop" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[#10201f] bg-[#ff6b4a] px-6 font-extrabold text-white no-underline shadow-[4px_4px_0_#10201f]">Back to the shop</Link>
    </div>
  );
}

export default async function OrderPage({ params, searchParams }: Props) {
  const { ref } = await params;
  const { t } = await searchParams;
  const tok = readLinkToken(t || "");

  let body: React.ReactNode;
  let paid = false;
  let free = false;
  if (!tok || tok.o !== ref) {
    body = <Notice title="This link isn't valid" text="Open your order from the button in your receipt email. If it has expired, contact us and we'll send a fresh one." />;
  } else {
    const order = await (await getDb()).collection("orders").findOne({ ref });
    if (!order) {
      body = <Notice title="We can't find that order" text="Please check the link in your receipt email, or contact us and we'll help." />;
    } else if (order.status === "review") {
      body = <Notice title="PayPal is checking your payment" text="Your files are released once the payment clears. Please don't pay again. Contact us with your order number and we'll help." />;
    } else if (order.status !== "paid") {
      body = <Notice title="Payment not completed" text="This order hasn't been paid, so there is nothing to download yet. You haven't been charged." />;
    } else {
      paid = true;
      free = !!order.free;
      const cat = await getCatalog();
      const items = (order.items as { id: string; title: string; price: number }[]).map((i) => {
        const p = cat.find((x) => x.id === i.id);
        return { ...i, p, url: p ? downloadLink(p, ref, "") : null };
      });
      body = (
        <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
          <section aria-labelledby="dl" className="rounded-[28px] border-2 border-[#10201f] bg-white p-5 shadow-[6px_6px_0_#10201f] sm:p-7">
            <h2 id="dl" className="mb-5 font-display text-2xl sm:text-3xl">Your downloads</h2>
            <ul className="grid gap-3">
              {items.map((i) => (
                <li key={i.id} className="flex flex-wrap items-center gap-4 rounded-2xl border-2 border-[#10201f] p-3 shadow-[3px_3px_0_#10201f]" style={{ background: `${i.p?.bg ?? "#fdeeb4"}55` }}>
                  <span className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl border-2 border-[#10201f] text-3xl" style={{ background: i.p?.bg }}>
                    {i.p?.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={i.p.image} alt="" decoding="async" className="absolute inset-0 size-full object-cover" />
                    ) : (i.p?.emoji ?? "📘")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg leading-tight sm:text-xl">{i.title}</span>
                    <span className="text-xs font-bold text-ink-soft">{i.p?.type ?? "Digital"} · {priceLabel(i.price)}</span>
                  </span>
                  {i.url ? (
                    <DownloadReviewPopup href={i.url} title={i.title} reviewEmail={site.email} />
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-dashed border-[#10201f]/50 bg-white/70 px-3 py-2 text-xs font-bold"><Clock size={14} /> File coming by email</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-semibold text-ink-soft">Each file can be downloaded up to 10 times. Print as many copies as you need for your own family or classroom.</p>
          </section>

          <aside className="grid gap-4 rounded-[28px] border-2 border-[#10201f] bg-[#fdeeb4] p-5 shadow-[6px_6px_0_#10201f] sm:p-7 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl sm:text-3xl">Receipt</h2>
            <dl className="grid gap-2 text-sm font-bold">
              <div className="flex justify-between gap-4"><dt>Order</dt><dd>{order.ref}</dd></div>
              <div className="flex justify-between gap-4"><dt>Date</dt><dd>{new Date(order.paidAt ?? order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</dd></div>
              {order.payerEmail && <div className="flex justify-between gap-4"><dt>Email</dt><dd className="truncate">{order.payerEmail}</dd></div>}
              <div className="flex justify-between border-t-2 border-[#10201f] pt-3 font-display text-2xl"><dt>{order.free ? "Price" : "Paid"}</dt><dd>{priceLabel(order.total)}</dd></div>
            </dl>
            <ul className="grid gap-2.5 text-sm font-semibold">
              <li className="flex items-start gap-2.5"><Mail size={16} className="mt-0.5 shrink-0" /> {order.free ? "Save a copy of your file on your own device." : "A receipt with your download links was emailed to you."}</li>
              <li className="flex items-start gap-2.5"><LinkIcon size={16} className="mt-0.5 shrink-0" /> Bookmark this page. It works for 90 days.</li>
            </ul>
            <Link href="/shop" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[#10201f] bg-white px-6 font-extrabold no-underline shadow-[4px_4px_0_#10201f] transition hover:-translate-y-0.5">{order.free ? "See more in the shop" : "Keep shopping"}</Link>
          </aside>
        </div>
      );
    }
  }

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-bg bg-grid-kid pt-32 pb-8 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 size-[520px] rounded-full bg-[#7dffd0]/35 blur-[120px]" />
          <div className="absolute bottom-0 -left-40 size-[420px] rounded-full bg-gold/25 blur-[120px]" />
        </div>
        <Container>
          {paid && <p className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-[#7dffd0] px-4 py-1.5 text-sm font-extrabold shadow-[3px_3px_0_#10201f]"><CheckCircle2 size={16} strokeWidth={3} /> {free ? "Your free download is ready" : "Payment received"}</p>}
          <h1 className={h1Class + " !text-[clamp(2.2rem,5vw,4rem)]"}>
            {paid ? <>Thank <span className={emClass}>you!</span></> : <>Your <span className={emClass}>order</span></>}
          </h1>
        </Container>
      </section>
      <Section className="pt-6!"><Container>{body}</Container></Section>
    </div>
  );
}
