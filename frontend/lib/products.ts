// ─────────────────────────────────────────────────────────────────────────────
// SHOP CATALOGUE — sample data. Replace titles, prices and the per-platform
// links below with the real listings from Etsy, Gumroad, Payhip and Teachers Pay Teachers.
// ─────────────────────────────────────────────────────────────────────────────

import { grammarPronounProducts } from "./grammarPronounBooks";
import { grammarPrepositionProducts } from "./grammarPrepositionBooks";
import { adjectiveProducts } from "./adjectiveBooks";
import { tokenKits, tokenBundle } from "./tokenKits";

export type Platform = "direct" | "etsy" | "gumroad" | "payhip" | "tpt";
export type ProductType = "eBook" | "Printable" | "Bundle";

export const platforms: Record<Platform, { name: string; short: string; color: string; ink: string; storeUrl: string; note: string }> = {
  direct: { name: "Hope Bridge", short: "Buy here", color: "#ffe45e", ink: "#10201f", storeUrl: "/shop", note: "Pay securely with PayPal · instant download" },
  etsy: { name: "Etsy", short: "Etsy", color: "#f1641e", ink: "#fff", storeUrl: "https://www.etsy.com/", note: "Instant digital download" },
  gumroad: { name: "Gumroad", short: "Gumroad", color: "#ff90e8", ink: "#10201f", storeUrl: "https://gumroad.com/", note: "Pay once, download forever" },
  payhip: { name: "Payhip", short: "Payhip", color: "#5cc0ff", ink: "#10201f", storeUrl: "https://payhip.com/", note: "Instant download after checkout" },
  tpt: { name: "Teachers Pay Teachers", short: "TpT", color: "#3fbf8f", ink: "#10201f", storeUrl: "https://www.teacherspayteachers.com/", note: "Classroom licence available" },
};

export type Product = {
  id: string;
  title: string;
  blurb: string;
  type: ProductType;
  price: number;
  emoji: string;
  bg: string;
  pages: string;
  format: string;
  featured?: boolean;
  badge?: string;
  /** optional cover image URL (https). Falls back to the emoji cover. */
  image?: string;
  /** optional gallery (up to 6 image URLs: real page previews). Shown on the detail page. */
  images?: string[];
  /** "screen" = shown on a tablet; "flat" = loose printed sheets (the image is a full scene, not a book) */
  look?: "screen" | "flat";
  /** the words / items a printable teaches (shown as chips) */
  words?: string[];
  /** headline numbers, e.g. { v: "36", l: "word cards" } */
  facts?: { v: string; l: string }[];
  /** detail-page copy for products added from the admin panel */
  details?: ProductDetail;
  /** private download file uploaded in the admin (never sent to visitors) */
  file?: { id: string; name: string; size: number; kind?: "pdf" | "zip"; pages?: number | null; uploadedAt?: string | null } | null;
  /** true when the product was created in the admin panel */
  custom?: boolean;
  /** one entry per platform it is sold on; `href` is the listing URL */
  sold: Partial<Record<Exclude<Platform, "direct">, string>>;
};

export const products: Product[] = [
  ...grammarPronounProducts,
  ...grammarPrepositionProducts,
  ...adjectiveProducts,
  ...tokenKits,
  tokenBundle,
];

export const money = (n: number) => `$${n.toFixed(n % 1 ? 2 : 0)}`;

// ── Detail-page content (sample copy — edit freely) ──────────────────────────
export type ProductDetail = {
  description: string;
  includes: string[];
  forWho: string[];
  previews: string[]; // labels for the preview-page thumbnails
  faq: { q: string; a: string }[];
};

export const commonFaq = [
  { q: "How do I get my files?", a: "Right after checkout the store sends you a download link, and you can also find it in your account on that store." },
  { q: "Can I print it more than once?", a: "Yes. Print as many copies as you need for your own child or your own classroom. Please don't resell or share the files." },
  { q: "Which store should I choose?", a: "They are the same files. Pick the store where you already have an account. Teachers Pay Teachers can also offer school purchase orders." },
];

export const productDetails: Record<string, ProductDetail> = {
};

/** Ways to buy a product: always "direct" (PayPal on this site), plus any marketplace links. */
export const platformsOf = (p: Pick<Product, "sold">): Platform[] => ["direct", ...(Object.keys(p.sold) as Platform[])];

export const platformHref = (p: Pick<Product, "id" | "sold">, k: Platform) =>
  k === "direct" ? `/shop/${p.id}` : (p.sold as Record<string, string | undefined>)[k] ?? platforms[k].storeUrl;

/** Detail copy for any product, with safe defaults for ones that have none. */
export function detailsOf(p: Product): ProductDetail {
  return (
    p.details ??
    productDetails[p.id] ?? {
      description: p.blurb,
      includes: [`${p.pages}`, p.format, "Instant digital download"],
      forWho: ["Parents and carers", "Teachers and therapists"],
      previews: ["Cover", "Page 1", "Page 2", "Page 3"],
      faq: commonFaq,
    }
  );
}
