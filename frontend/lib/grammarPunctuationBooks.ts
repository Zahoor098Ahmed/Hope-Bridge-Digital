import type { Product } from "./products";

const books = [
  { key: "full-stop", mark: "Full Stop", story: "Stop at the Dot", bg: "#fdeeb4" },
  { key: "comma", mark: "Comma", story: "Apples, Carrots and Lettuce", bg: "#d8f5e3" },
  { key: "question-mark", mark: "Question Mark", story: "Where Is Mano?", bg: "#d9f3ff" },
  { key: "exclamation-mark", mark: "Exclamation Mark", story: "Wow!", bg: "#ffe3ea" },
  { key: "apostrophe", mark: "Apostrophe", story: "Sara’s Kite", bg: "#e4deff" },
  { key: "quotation-marks", mark: "Quotation Marks", story: "Sara Said, “Hello!”", bg: "#ffe9d6" },
  { key: "colon", mark: "Colon", story: "Here Is the List", bg: "#d8f5e3" },
  { key: "semicolon", mark: "Semicolon", story: "Robbie Is Fast; Milo Is Slow", bg: "#e0ecff" },
  { key: "hyphen", mark: "Hyphen", story: "Long-Eared Robbie", bg: "#e7f5c9" },
  { key: "dash", mark: "Dash", story: "Wait for It", bg: "#ffe9d6" },
  { key: "parentheses", mark: "Parentheses", story: "Mano (the Cat)", bg: "#e4deff" },
  { key: "ellipsis", mark: "Ellipsis", story: "Shh… Mano Is Asleep", bg: "#fbe0f4" },
];

export const grammarPunctuationProducts: Product[] = books.map(({ key, mark, story, bg }) => {
  const id = `grammar-punctuation-${key}`;
  return {
    id,
    title: `Punctuation: ${mark} · Printable`,
    blurb: `${story} is a print-and-play storybook with 10 fill-in pages and 30 cut-out cards.`,
    type: "Printable",
    price: 1,
    emoji: "📘",
    bg,
    pages: "13 pages",
    format: "PDF · Print & velcro",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg`),
    details: {
      description: `${story} is an illustrated HopeBridge Digital storybook by Maria Saeed Akif. Read the story together and choose the punctuation that fits each sentence.`,
      includes: [
        "13-page landscape PDF",
        "10 illustrated fill-in story pages",
        "A closing page explaining the punctuation mark",
        "30 cut-out cards with page numbers and setup instructions",
      ],
      forWho: ["Families reading together", "Teachers and teaching assistants", "Speech and language therapists"],
      previews: ["Cover", "First story page", "Story activity", "Punctuation guide"],
      faq: [
        { q: "Can we use it without velcro?", a: "Yes. Children can point to, circle, or write their answer." },
        { q: "What do I need for the velcro version?", a: "Print the card sheet on card stock, laminate it, cut out the cards, and add velcro dots using the instructions in the PDF." },
      ],
    },
    sold: {},
  };
});
