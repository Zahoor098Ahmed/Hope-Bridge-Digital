// HopeBridge Digital Grammar Series · Verbs: three print-and-play storybooks with velcro word cards.
// Page previews are rendered from the real PDFs in /public/shop/grammar-verbs-<type>/.
// The downloadable PDFs are uploaded in the admin panel (Shop → product → file).
import type { Product } from "./products";

type Spec = { key: string; label: string; sub: string; words: string[]; tint: string; rule: string };

const specs: Spec[] = [
  { key: "action", label: "Action", sub: "Run, Jump, Fly!", words: ["runs", "sleeps", "holds", "eats", "fly", "wave", "jump", "hops", "swim"], tint: "#ffe9d6", rule: "An action verb is a doing word. It tells what someone does: run, eat, fly, swim." },
  { key: "helping", label: "Helping", sub: "Robbie Is Running", words: ["is", "are", "am", "can"], tint: "#d8f5e3", rule: "A helping verb helps the main doing word: Robbie is running. The pets are playing. Robbie can hop." },
  { key: "linking", label: "Linking", sub: "Mano Is a Cat", words: ["is", "are", "am", "looks", "feels", "tastes"], tint: "#fbe0f4", rule: "A linking verb joins the subject to a word that tells about it. It does not show an action: Mano is a cat. The soup is hot." },
];

const faq = [
  { q: "What do I need to make the book?", a: "Card stock, a laminator or clear sticky film, velcro dots (rough and soft sides), scissors and 2 or 3 binder rings. The word-card page inside the PDF has the three setup steps." },
  { q: "Who is it for?", a: "Early learners reading together with a grown-up. To make it easier, take one card off the strip so there are only two to choose from. To make it harder, ask the child to say the word before picking a card." },
  { q: "How many word cards are there?", a: "30 cards in total, three for every fill-in page. Each card shows its page number, so they are easy to sort and put back." },
  { q: "No velcro. Can we still use it?", a: "Yes. The child can point to, circle or write the right word instead." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. The PDF can be printed as many times as needed for one child or one classroom, but please do not resell or share the file." },
];

export const grammarVerbProducts: Product[] = specs.map((s, i) => {
  const id = `grammar-verbs-${s.key}`;
  return {
    id,
    title: `Verbs: ${s.label}`,
    blurb: `${s.sub}. A print-and-play storybook with 10 fill-in pages and 30 velcro word cards. Book ${i + 1} of 3 in the Grammar Series.`,
    type: "Printable",
    price: 3.99,
    emoji: "📘",
    bg: s.tint,
    pages: "13 pages",
    format: "PDF · Print & velcro",
    image: `/shop/${id}/cover.jpg?v=1`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg?v=1`),
    details: {
      description: `${s.sub}. A print-and-play storybook from the HopeBridge Digital Grammar Series, written by Maria Saeed Akif. The child reads 10 short illustrated fill-in pages, picks the right word card and sticks it into the sentence with velcro. ${s.rule}`,
      includes: [
        "13-page printable PDF (landscape)",
        "10 illustrated fill-in story pages",
        "30 word cards to cut out and stick on with velcro",
        s.key === "linking" ? "Three choices on every page, one of them is an action word that does not fit" : "Three choices on every page, one of them is a describing word that does not fit",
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
      { v: "13", l: "pages" },
      { v: "10", l: "fill-in pages" },
      { v: "30", l: "word cards" },
      { v: String(s.words.length), l: s.words.length === 1 ? "word" : "key words" },
    ],
    sold: {},
  } satisfies Product;
});
