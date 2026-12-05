// HopeBridge Digital Grammar Series · Prepositions: six print-and-play storybooks with velcro word cards.
// Page previews are rendered from the real PDFs in /public/shop/grammar-prepositions-<type>/.
// The downloadable PDFs are uploaded in the admin panel (Shop → product → file).
import type { Product } from "./products";

type Spec = { key: string; label: string; sub: string; words: string[]; tint: string; rule: string };

const specs: Spec[] = [
  { key: "agent", label: "Agent", sub: "Who Did It?", words: ["by"], tint: "#e4deff", rule: "We use by to tell who does the action: The kite is flown by Sara." },
  { key: "cause-reason", label: "Cause and Reason", sub: "Because of the Rain", words: ["because of", "for"], tint: "#d9f3ff", rule: "Because of and for tell us the reason. We say because of the rain, and thank you for the ball." },
  { key: "direction-movement", label: "Direction and Movement", sub: "Over, Into, Across!", words: ["into", "out of", "over", "across", "to"], tint: "#d8f5e3", rule: "Prepositions of direction tell us where something moves: into, out of, over, across or to." },
  { key: "instrument", label: "Instrument", sub: "With a Spoon, by Bus!", words: ["with", "by"], tint: "#ffe9d6", rule: "We use with for the thing we use (with a spoon), and by for how we travel (by bus)." },
  { key: "place", label: "Place", sub: "Mano Hides!", words: ["in", "on", "under", "behind"], tint: "#fbe0f4", rule: "Prepositions of place tell us where something is: in, on, under or behind." },
  { key: "time", label: "Time", sub: "Time for Fun!", words: ["at", "on", "in"], tint: "#fdeeb4", rule: "Prepositions of time tell us when. We say at for a clock time and at night, on for days, and in for parts of the day and seasons." },
];

const faq = [
  { q: "What do I need to make the book?", a: "Card stock, a laminator or clear sticky film, velcro dots (rough and soft sides), scissors and 2 or 3 binder rings. The word-card page inside the PDF has the three setup steps." },
  { q: "Who is it for?", a: "Early learners reading together with a grown-up. To make it easier, take one card off the strip so there are only two to choose from. To make it harder, ask the child to say the word before picking a card." },
  { q: "How many word cards are there?", a: "30 cards in total, three for every fill-in page. Each card shows its page number, so they are easy to sort and put back." },
  { q: "No velcro. Can we still use it?", a: "Yes. The child can point to, circle or write the right word instead." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. The PDF can be printed as many times as needed for one child or one classroom, but please do not resell or share the file." },
];

export const grammarPrepositionProducts: Product[] = specs.map((s, i) => {
  const id = `grammar-prepositions-${s.key}`;
  return {
    id,
    title: `Prepositions: ${s.label}`,
    blurb: `${s.sub}. A print-and-play storybook with 10 fill-in pages and 30 velcro word cards. Book ${i + 1} of 6 in the Grammar Series.`,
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
        "Three choices on every page, one of them is a distractor word",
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
