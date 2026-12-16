// ─────────────────────────────────────────────────────────────────────────────
// SHOP CATALOGUE — sample data. Replace titles, prices and the per-platform
// links below with the real listings from Etsy, Gumroad, Payhip and Teachers Pay Teachers.
// ─────────────────────────────────────────────────────────────────────────────

import { grammarPronounProducts } from "./grammarPronounBooks";
import { grammarPrepositionProducts } from "./grammarPrepositionBooks";
import { grammarAdverbProducts } from "./grammarAdverbBooks";
import { grammarConjunctionProducts } from "./grammarConjunctionBooks";
import { adjectiveProducts } from "./adjectiveBooks";
import { subjectVerbEbookProducts } from "./subjectVerbEbooks";
import { grammarSubjectVerbProducts } from "./grammarSubjectVerbBooks";
import { singularPluralEbookProducts } from "./singularPluralEbooks";
import { grammarSingularPluralProducts } from "./grammarSingularPluralBooks";
import { apostropheEbookProducts } from "./apostropheEbooks";
import { grammarApostropheProducts } from "./grammarApostropheBooks";
import { capitalizationEbookProducts } from "./capitalizationEbooks";
import { grammarCapitalizationProducts } from "./grammarCapitalizationBooks";
import { articleEbookProducts } from "./articleEbooks";
import { grammarArticleProducts } from "./grammarArticleBooks";
import { verbEbookProducts } from "./verbEbooks";
import { interjectionEbookProducts } from "./interjectionEbooks";
import { grammarInterjectionProducts } from "./grammarInterjectionBooks";
import { grammarVerbProducts } from "./grammarVerbBooks";
import { pronounEbookProducts } from "./pronounEbooks";
import { prepositionEbookProducts } from "./prepositionEbooks";
import { conjunctionEbookProducts } from "./conjunctionEbooks";
import { adverbEbookProducts } from "./adverbEbooks";
import { tokenKits, tokenBundle } from "./tokenKits";
import { circleItProducts } from "./circleIt";
import { oddOneOutProducts } from "./oddOneOut";
import { punctuationEbookProducts } from "./punctuationEbooks";
import { grammarPunctuationProducts } from "./grammarPunctuationBooks";
import { grammarNounProducts, nounEbookProducts } from "./grammarNounBooks";

export type Platform = "direct" | "etsy" | "gumroad" | "payhip" | "tpt";
export type ProductType = "eBook" | "Printable" | "Token Economy" | "Bundle";

export const platforms: Record<Platform, { name: string; short: string; color: string; ink: string; storeUrl: string; note: string }> = {
  direct: { name: "Hope Bridge", short: "Buy here", color: "#ffe45e", ink: "#10201f", storeUrl: "/shop", note: "Pay securely with PayPal · instant download" },
  etsy: { name: "Etsy", short: "Etsy", color: "#f1641e", ink: "#fff", storeUrl: "https://www.etsy.com/", note: "Instant digital download" },
  gumroad: { name: "Gumroad", short: "Gumroad", color: "#ff90e8", ink: "#10201f", storeUrl: "https://gumroad.com/", note: "Pay once, download forever" },
  payhip: { name: "Payhip", short: "Payhip", color: "#5cc0ff", ink: "#10201f", storeUrl: "https://payhip.com/", note: "Instant download after checkout" },
  tpt: { name: "Teachers Pay Teachers", short: "TpT", color: "#3fbf8f", ink: "#10201f", storeUrl: "https://www.teacherspayteachers.com/", note: "Classroom licence available" },
};

/** Outside stores with a real shop page. A bare homepage is not shown to visitors: put your own store address in `storeUrl` above. */
export const storeLinks = (Object.keys(platforms) as Platform[]).filter((k) => k !== "direct" && new URL(platforms[k].storeUrl).pathname.length > 1);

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
  /** a kit sold in two paper sizes; `twin` is the other listing, `alt` ones are left off the "All" tab */
  paper?: { size: string; twin: string; alt: boolean };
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

function subjectBundle(id: string, subject: string, ebooks: Product[], printables: Product[] = []): Product {
  const items = [...ebooks, ...printables];
  const mixed = printables.length > 0;
  const ebookCount = `${ebooks.length} e-book${ebooks.length === 1 ? "" : "s"}`;
  const pdfCount = `${printables.length} PDF${printables.length === 1 ? "" : "s"}`;
  const edition = mixed ? `E-book${ebooks.length === 1 ? "" : "s"} & Printable${printables.length === 1 ? "" : "s"}` : `All ${ebooks.length} E-books`;
  const cover = `/shop/${id}-complete-set/bundle.jpg`;
  const sample = ebooks[0];
  const blurb = `${subject} practice with ${ebookCount}${mixed ? ` and ${pdfCount}` : ""} in one download.`;
  return {
    id: `${id}-complete-set`,
    title: `${subject} Complete Set · ${edition}`,
    blurb,
    type: "Bundle",
    price: BUNDLE_PRICE,
    emoji: "📚",
    bg: "#fdeeb4",
    pages: mixed ? `${ebookCount} · ${pdfCount}` : ebookCount,
    format: mixed ? "Interactive HTML + printable PDFs" : "ZIP of interactive HTML e-books",
    look: "flat",
    image: cover,
    images: [cover, `/shop/${sample.id}/m2.jpg`, `/shop/${sample.id}/m3.jpg`, mixed ? `/shop/${printables[0].id}/m2.jpg` : `/shop/${sample.id}/m4.jpg`],
    sold: {},
    details: {
      description: blurb,
      includes: items.map((p) => p.title),
      forWho: ["Parents and carers", "Teachers and therapists"],
      previews: ["Cover", "Question page", "Right answer", mixed ? "Printable activity" : "The end"],
      faq: [
        { q: "How do I open the bundle?", a: mixed ? "Unzip the download, open the e-books in your browser, and open the PDFs to read or print them." : "Unzip the download and open any HTML e-book in your browser." },
      ],
    },
  };
}

export const BUNDLE_PRICE = 5;
/** Free downloads that come with the website. Any other product can be made free in the admin panel (price 0). */
const FREE_BOOKS = /^(grammar-)?(nouns|verbs)-/; // every Nouns and Verbs e-book and printable
export const priceLabel = (n: number) => (n === 0 ? "Free" : money(n));
export const money = (n: number) => `$${n.toFixed(n % 1 ? 2 : 0)}`;

function printableBundle(subjectId: string, subject: string, printables: Product[]): Product {
  const id = `${subjectId}-printables-complete-set`;
  const cover = `/shop/${id}/bundle.jpg`;
  const count = printables.length;
  const blurb = `All ${count} ${subject} printable storybooks in one ZIP. Print the activities and cut out the cards for hands-on practice.`;
  return {
    id,
    title: `${subject} Complete Set · All ${count} Printables`,
    blurb,
    type: "Bundle",
    price: BUNDLE_PRICE,
    emoji: "📚",
    bg: "#fdeeb4",
    pages: `${count} printable PDFs`,
    format: "ZIP of printable PDFs",
    look: "flat",
    image: cover,
    images: [cover, ...printables.slice(0, 3).map((p) => `/shop/${p.id}/m2.jpg`)],
    sold: {},
    details: {
      description: blurb,
      includes: printables.map((p) => p.title),
      forWho: ["Families reading together", "Teachers and therapists"],
      previews: ["Cover", ...printables.slice(0, 3).map((p) => p.title)],
      faq: [{ q: "How do I use the printables?", a: "Unzip the bundle, open the PDF you want, and print it. Each storybook includes its own card setup instructions." }],
    },
  };
}

const storefrontProducts: Product[] = [
  ...circleItProducts,
  ...oddOneOutProducts,
  ...grammarPronounProducts,
  ...grammarPrepositionProducts,
  ...grammarAdverbProducts,
  ...grammarConjunctionProducts,
  ...grammarVerbProducts,
  ...grammarInterjectionProducts,
  ...grammarArticleProducts,
  ...grammarCapitalizationProducts,
  ...grammarApostropheProducts,
  ...grammarSingularPluralProducts,
  ...grammarSubjectVerbProducts,
  ...grammarPunctuationProducts,
  ...grammarNounProducts,
  ...adverbEbookProducts,
  ...conjunctionEbookProducts,
  ...prepositionEbookProducts,
  ...pronounEbookProducts,
  ...verbEbookProducts,
  ...interjectionEbookProducts,
  ...articleEbookProducts,
  ...capitalizationEbookProducts,
  ...apostropheEbookProducts,
  ...singularPluralEbookProducts,
  ...subjectVerbEbookProducts,
  ...nounEbookProducts,
  ...punctuationEbookProducts,
  ...adjectiveProducts,
  ...tokenKits,
  tokenBundle,
].map((p): Product => ({ ...p, price: p.type === "Bundle" ? BUNDLE_PRICE : FREE_BOOKS.test(p.id) ? 0 : 1 })).concat([
  subjectBundle("prepositions-ebooks", "Prepositions", prepositionEbookProducts),
  subjectBundle("pronouns-ebooks", "Pronouns", pronounEbookProducts),
  subjectBundle("verbs-ebooks", "Verbs", verbEbookProducts),
  subjectBundle("conjunctions-ebooks", "Conjunctions", conjunctionEbookProducts),
  printableBundle("adverbs", "Adverbs", grammarAdverbProducts),
  printableBundle("punctuation", "Punctuation", grammarPunctuationProducts),
  printableBundle("prepositions", "Prepositions", grammarPrepositionProducts),
  printableBundle("pronouns", "Pronouns", grammarPronounProducts),
  printableBundle("verbs", "Verbs", grammarVerbProducts),
  printableBundle("conjunctions", "Conjunctions", grammarConjunctionProducts),
  printableBundle("nouns", "Nouns", grammarNounProducts),
]);

const comparedBundleItems: Record<string, string[]> = {
  "adverbs-complete-set": adverbEbookProducts.filter((p) => p.type === "eBook").map((p) => p.id),
  "adjectives-complete-set": adjectiveProducts.filter((p) => p.type === "eBook").map((p) => p.id),
  "nouns-printables-complete-set": grammarNounProducts.map((p) => p.id),
};

export function withBundleSavings<T extends Product>(catalog: T[], available: (p: T) => boolean): T[] {
  const prices = new Map(catalog.filter(available).map((p) => [p.id, Math.round(p.price * 100)]));
  return catalog.map((p) => {
    const ids = comparedBundleItems[p.id];
    if (!ids) return p;
    const total = ids.reduce((sum, id) => sum + (prices.get(id) ?? 0), 0);
    const savings = total - Math.round(p.price * 100);
    const percent = total > 0 ? Math.floor(savings * 1000 / total) / 10 : 0;
    const badge = savings > 0 && ids.every((id) => prices.has(id))
      ? p.id === "nouns-printables-complete-set" ? `Save ${money(savings / 100)}` : `Save ${percent}%`
      : undefined;
    return { ...p, badge };
  });
}

export const products = withBundleSavings(storefrontProducts, () => true);

// Keep the original product IDs available to order receipts and paid downloads.
export const retiredProducts = [
  subjectBundle("verbs", "Verbs", verbEbookProducts, grammarVerbProducts),
  subjectBundle("grammar-pronouns", "Pronouns", pronounEbookProducts, grammarPronounProducts),
  subjectBundle("prepositions", "Prepositions", prepositionEbookProducts, grammarPrepositionProducts),
  subjectBundle("conjunctions", "Conjunctions", conjunctionEbookProducts, grammarConjunctionProducts),
  subjectBundle("articles", "Articles", articleEbookProducts, grammarArticleProducts),
  subjectBundle("interjections", "Interjections", interjectionEbookProducts, grammarInterjectionProducts),
  subjectBundle("apostrophe", "Apostrophes", apostropheEbookProducts, grammarApostropheProducts),
  subjectBundle("capitalization", "Capitalization", capitalizationEbookProducts, grammarCapitalizationProducts),
  subjectBundle("singular-plural", "Singular and Plural", singularPluralEbookProducts, grammarSingularPluralProducts),
  subjectBundle("subject-verb-agreement", "Subject–Verb Agreement", subjectVerbEbookProducts, grammarSubjectVerbProducts),
];

/** Token economy kits (and their set) have their own tab in the shop. */
export const isTokenEconomy = (p: Pick<Product, "id">) => p.id.startsWith("tokens-");

/** "Circle It!" has its own category in the shop. */
export const isCircleIt = (p: Pick<Product, "id">) => p.id.startsWith("circle-it");

export type ShopType = ProductType | "All" | "Free" | "Grammar" | "Circle It" | "Odd One Out";

/** "Odd One Out!" has its own category in the shop. */
export const isOddOneOut = (p: Pick<Product, "id">) => p.id.startsWith("odd-one-out");

export type BundleFilter = "all" | "ebooks" | "printables";

export function matchesBundleFilter(p: Product, filter: BundleFilter) {
  if (filter === "all") return true;
  const format = p.format.toLowerCase();
  const printable = /pdf|printable/.test(format);
  const ebook = /e-?books?|html/.test(format) || (!printable && p.look === "screen");
  return filter === "ebooks" ? ebook && !printable : printable && !ebook;
}

export function matchesShopType(p: Product, type: ShopType) {
  if (type === "Grammar") return (p.type === "eBook" || p.type === "Printable") && !isCircleIt(p) && !isOddOneOut(p) && !isTokenEconomy(p);
  if (type === "Circle It") return isCircleIt(p);
  if (type === "Odd One Out") return isOddOneOut(p);
  if (type === "Free") return p.price === 0;
  if (p.type === "Bundle" || type === "Bundle") return p.type === type;
  if (type === "All") return !p.paper?.alt; // one paper size of each kit
  if (type === "Token Economy") return p.type === type || isTokenEconomy(p);
  return p.type === type && !(type === "Printable" && isTokenEconomy(p));
}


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

/** The grammar topics, in the order they appear in the shop. */
export const GRAMMAR_TOPICS = ["Nouns", "Verbs", "Pronouns", "Adjectives", "Adverbs", "Prepositions", "Conjunctions", "Interjections", "Articles", "Punctuation", "Capitalization", "Apostrophe", "Singular & Plural", "Subject–Verb Agreement"];

/** The topic comes from the title ("Nouns: Common", "Verbs Complete Set"), so admin products named that way are sorted too. */
export function topicOf(p: Product) {
  const start = p.title.split(/:| Complete/)[0].trim();
  return isTokenEconomy(p) ? undefined : GRAMMAR_TOPICS.find((t) => t === start);
}
