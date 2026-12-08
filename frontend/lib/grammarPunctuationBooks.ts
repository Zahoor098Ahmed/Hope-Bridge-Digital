import type { Product } from "./products";

const books = [
  { key: "full-stop", mark: "Full Stop", story: "Stop at the Dot", bg: "#fdeeb4", symbol: "." },
  { key: "comma", mark: "Comma", story: "Apples, Carrots and Lettuce", bg: "#d8f5e3", symbol: "," },
  { key: "question-mark", mark: "Question Mark", story: "Where Is Mano?", bg: "#d9f3ff", symbol: "?" },
  { key: "exclamation-mark", mark: "Exclamation Mark", story: "Wow!", bg: "#ffe3ea", symbol: "!" },
  { key: "apostrophe", mark: "Apostrophe", story: "Sara’s Kite", bg: "#e4deff", symbol: "’" },
  { key: "quotation-marks", mark: "Quotation Marks", story: "Sara Said, “Hello!”", bg: "#ffe9d6", symbol: "“ ”" },
  { key: "colon", mark: "Colon", story: "Here Is the List", bg: "#d8f5e3", symbol: ":" },
  { key: "semicolon", mark: "Semicolon", story: "Robbie Is Fast; Milo Is Slow", bg: "#e0ecff", symbol: ";" },
  { key: "hyphen", mark: "Hyphen", story: "Long-Eared Robbie", bg: "#e7f5c9", symbol: "-" },
  { key: "dash", mark: "Dash", story: "Wait for It", bg: "#ffe9d6", symbol: "—" },
  { key: "parentheses", mark: "Parentheses", story: "Mano (the Cat)", bg: "#e4deff", symbol: "( )" },
  { key: "ellipsis", mark: "Ellipsis", story: "Shh… Mano Is Asleep", bg: "#fbe0f4", symbol: "…" },
];

export const grammarPunctuationProducts: Product[] = books.map(({ key, mark, story, bg, symbol }) => {
  const id = `grammar-punctuation-${key}`;
  return {
    id,
    title: `Punctuation: ${mark}`,
    blurb: `${story} is a print-and-play storybook with 10 fill-in pages and 30 cut-out cards.`,
    type: "Printable",
    price: 1,
    emoji: "📘",
    bg,
    pages: "13 pages",
    format: "PDF · Print & velcro",
    image: `/shop/${id}/cover.jpg?v=2`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg?v=2`),
    details: {
      description: `${story} is an illustrated HopeBridge Digital storybook by Maria Saeed Akif. Read the story together and choose the punctuation that fits each sentence.`,
      includes: [
        "13-page landscape PDF",
        "10 illustrated fill-in story pages",
        "A closing page explaining the punctuation mark",
        "30 cut-out cards with page numbers and setup instructions",
      ],
      forWho: ["Families reading together", "Teachers and teaching assistants", "Speech and language therapists"],
      previews: ["Cover", "Fill-in page", "Fill-in page", "Word cards"],
      faq: [
        { q: "Can we use it without velcro?", a: "Yes. Children can point to, circle, or write their answer." },
        { q: "What do I need for the velcro version?", a: "Print the card sheet on card stock, laminate it, cut out the cards, and add velcro dots using the instructions in the PDF." },
      ],
    },
    words: [`${mark}  ${symbol}`],
    facts: [{ v: "13", l: "pages" }, { v: "10", l: "fill-in pages" }, { v: "30", l: "cut-out cards" }, { v: "3", l: "choices per page" }],
    sold: {},
  };
});
