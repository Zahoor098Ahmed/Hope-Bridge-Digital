// HopeBridge Digital Grammar Series · Adverbs: eight print-and-play storybooks with velcro word cards.
// Page previews are rendered from the real PDFs in /public/shop/grammar-adverbs-<type>/.
// The downloadable PDFs are uploaded in the admin panel (Shop → product → file).
import type { Product } from "./products";

type Spec = { key: string; label: string; sub: string; words: string[]; tint: string; rule: string };

const specs: Spec[] = [
  { key: "manner", label: "Manner", sub: "Race Day in the Park", words: ["quickly", "slowly", "loudly", "quietly", "happily"], tint: "#e4deff", rule: "Adverbs of manner tell us how something happens. Many of them end in -ly: quick becomes quickly, and loud becomes loudly." },
  { key: "place", label: "Place", sub: "Up, Down, All Around", words: ["up", "down", "inside", "outside", "everywhere"], tint: "#d9f3ff", rule: "Adverbs of place tell us where something happens: up, down, inside, outside and everywhere." },
  { key: "time", label: "Time", sub: "Our Busy Days", words: ["early", "late", "yesterday", "today", "tomorrow"], tint: "#fdeeb4", rule: "Adverbs of time tell us when something happens: early, late, yesterday, today and tomorrow." },
  { key: "frequency", label: "Frequency", sub: "Every Day of the Week", words: ["always", "often", "sometimes", "rarely", "never"], tint: "#d8f5e3", rule: "Adverbs of frequency tell us how often something happens: always, often, sometimes, rarely and never." },
  { key: "degree", label: "Degree", sub: "Very, Too, Almost", words: ["very", "too", "almost", "enough", "a little"], tint: "#ffe9d6", rule: "Adverbs of degree tell us how much: very, too, almost, enough and a little." },
  { key: "interrogative", label: "Interrogative", sub: "Omar Asks!", words: ["Where", "When", "Why", "How"], tint: "#fbe0f4", rule: "Question words help us ask. Where asks about a place, when about a time, why about a reason, and how about the way." },
  { key: "relative", label: "Relative", sub: "The Place Where We Play", words: ["where", "when", "why"], tint: "#ffe0e0", rule: "Relative adverbs join two ideas. We use where for a place, when for a time, and why for a reason." },
  { key: "reason-purpose", label: "Reason and Purpose", sub: "Why? Because!", words: ["so", "because"], tint: "#e6f4c8", rule: "Reason words tell us why something happens. We say so before what happens next, and because before the reason." },
];

const faq = [
  { q: "What do I need to make the book?", a: "Card stock, a laminator or clear sticky film, velcro dots (rough and soft sides), scissors and 2 or 3 binder rings. The word-card page inside the PDF has the three setup steps." },
  { q: "Who is it for?", a: "Early learners reading together with a grown-up. To make it easier, take one card off the strip so there are only two to choose from. To make it harder, ask the child to say the word before picking a card." },
  { q: "How many word cards are there?", a: "30 cards in total, three for every fill-in page. Each card shows its page number, so they are easy to sort and put back." },
  { q: "No velcro. Can we still use it?", a: "Yes. The child can point to, circle or write the right word instead." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. The PDF can be printed as many times as needed for one child or one classroom, but please do not resell or share the file." },
];

export const grammarAdverbProducts: Product[] = specs.map((s, i) => {
  const id = `grammar-adverbs-${s.key}`;
  return {
    id,
    title: `Adverbs: ${s.label}`,
    blurb: `${s.sub}. A print-and-play storybook with 10 fill-in pages and 30 velcro word cards. Book ${i + 1} of 8 in the Grammar Series.`,
    type: "Printable",
    price: 3.99,
    emoji: "📘",
    bg: s.tint,
    pages: "13 pages",
    format: "PDF · Print & velcro",
    image: `/shop/${id}/cover.jpg?v=3`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg?v=3`),
    details: {
      description: `${s.sub}. A print-and-play storybook from the HopeBridge Digital Grammar Series, written by Maria Saeed Akif. The child reads 10 short illustrated fill-in pages, picks the right word card and sticks it into the sentence with velcro. ${s.rule}`,
      includes: [
        "13-page printable PDF (landscape)",
        "10 illustrated fill-in story pages",
        "30 word cards to cut out and stick on with velcro",
        "Three choices on every page, one of them is a distractor verb",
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
