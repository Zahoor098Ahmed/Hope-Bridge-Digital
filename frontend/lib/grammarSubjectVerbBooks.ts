// HopeBridge Digital Grammar Series · Subject–Verb Agreement: one print-and-play storybook with velcro word cards.
// Page previews are rendered from the real PDFs in /public/shop/grammar-subject-verb-agreement-<type>/.
// The downloadable PDFs are uploaded in the admin panel (Shop → product → file).
import type { Product } from "./products";

type Spec = { key: string; label: string; sub: string; words: string[]; tint: string; rule: string };

const specs: Spec[] = [
  { key: "all-types", label: "All Types", sub: "Robbie Runs, The Pets Run", words: ["runs", "run", "sleeps", "play", "is", "are"], tint: "#d9f2e3", rule: "The verb must match the subject: one takes -s (Robbie runs), more than one does not (the pets run), two joined with and count as more than one, and a group word such as team counts as one." },
];

const faq = [
  { q: "What do I need to make the book?", a: "Card stock, a laminator or clear sticky film, velcro dots (rough and soft sides), scissors and 2 or 3 binder rings. The word-card pages inside the PDF have the three setup steps." },
  { q: "Who is it for?", a: "Early learners reading together with a grown-up. To make it easier, take one card off the strip so there are only two to choose from. To make it harder, ask the child to say the word before picking a card." },
  { q: "How many word cards are there?", a: "36 cards in total, three for every fill-in page. Each card shows its page number, so they are easy to sort and put back." },
  { q: "No velcro. Can we still use it?", a: "Yes. The child can point to, circle or write the right word instead." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. The PDF can be printed as many times as needed for one child or one classroom, but please do not resell or share the file." },
];

export const grammarSubjectVerbProducts: Product[] = specs.map((s) => {
  const id = `grammar-subject-verb-agreement-${s.key}`;
  return {
    id,
    title: `Subject–Verb Agreement: ${s.label}`,
    blurb: `${s.sub}. A print-and-play storybook with 12 fill-in pages and 36 velcro word cards, in 4 short chapters.`,
    type: "Printable",
    price: 3.99,
    emoji: "📘",
    bg: s.tint,
    pages: "16 pages",
    format: "PDF · Print & velcro",
    image: `/shop/${id}/cover.jpg?v=1`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg?v=1`),
    details: {
      description: `${s.sub}. A print-and-play storybook from the HopeBridge Digital Grammar Series, written by Maria Saeed Akif. The child reads 12 short illustrated fill-in pages, picks the right word card and sticks it into the sentence with velcro. ${s.rule}`,
      includes: [
        "16-page printable PDF (landscape)",
        "12 illustrated fill-in story pages in 4 chapters",
        "36 word cards to cut out and stick on with velcro",
        "Three word choices on every page",
        "A closing page that explains the rule in plain words",
      ],
      forWho: [
        "Parents reading with an early learner at home",
        "Teachers and teaching assistants",
        "Speech and language therapists",
      ],
      previews: ["Cover", "Fill-in page", "Fill-in page", "Word cards"],
      faq,
    },
    words: s.words,
    facts: [
      { v: "16", l: "pages" },
      { v: "12", l: "fill-in pages" },
      { v: "36", l: "word cards" },
      { v: "4", l: "chapters" },
    ],
    sold: {},
  } satisfies Product;
});
