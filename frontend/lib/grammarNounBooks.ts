import type { Product } from "./products";

const books = [
  { key: "common", label: "Common", story: "A Cat, a Kite and a Ball", bg: "#fdeeb4", words: ["cat", "rabbit", "cow", "turtle", "ball", "kite"] },
  { key: "proper", label: "Proper", story: "Hello, Mano!", bg: "#d9f3ff", words: ["Mano", "Robbie", "Lola", "Milo", "Omar", "Sara"] },
  { key: "countable", label: "Countable", story: "One, Two, Three Carrots", bg: "#ffe9d6", words: ["carrots", "fish", "bowls", "apple", "mice", "sheep"] },
  { key: "uncountable", label: "Uncountable", story: "Some Milk, Some Hay", bg: "#d8f5e3", words: ["hay", "juice", "soup", "rain", "milk", "water"] },
  { key: "collective", label: "Collective", story: "A Flock of Birds", bg: "#e4deff", words: ["flock", "team", "family", "bunch", "school", "pile"] },
  { key: "concrete", label: "Concrete", story: "Things I Can Touch", bg: "#e7f5c9", words: ["kite", "ball", "carrot", "sun", "bowl", "bell"] },
  { key: "abstract", label: "Abstract", story: "Love, Joy and Kindness", bg: "#fbe0f4", words: ["love", "joy", "sadness", "speed", "patience", "kindness"] },
];

export const grammarNounProducts: Product[] = books.map(({ key, label, story, bg, words }) => {
  const id = `grammar-nouns-${key}`;
  return {
    id,
    title: `Nouns: ${label}`,
    blurb: `${story}. Practice ${label.toLowerCase()} nouns with 10 fill-in story pages and 30 cut-out word cards.`,
    type: "Printable",
    price: 1,
    emoji: "📘",
    bg,
    pages: "13 pages",
    format: "PDF · Print & velcro",
    image: `/shop/${id}/cover.jpg?v=2`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg?v=2`),
    details: {
      description: `${story} is an illustrated HopeBridge Digital storybook by Maria Saeed Akif. Read together and choose the noun that fits each sentence.`,
      includes: [
        "13-page landscape PDF",
        "10 illustrated fill-in story pages",
        "A review page with examples from the story",
        "30 cut-out word cards with page numbers and setup instructions",
      ],
      forWho: ["Families reading together", "Teachers and teaching assistants", "Speech and language therapists"],
      previews: ["Cover", "Fill-in page", "Fill-in page", "Word cards"],
      faq: [
        { q: "Can we use it without velcro?", a: "Yes. Children can point to, circle, or write their answer." },
        { q: "What do I need for the velcro version?", a: "Print the word card page on card stock, laminate it, cut out the cards, and add velcro dots using the instructions in the PDF." },
      ],
    },
    words,
    facts: [{ v: "13", l: "pages" }, { v: "10", l: "fill-in pages" }, { v: "30", l: "cut-out cards" }, { v: "3", l: "choices per page" }],
    sold: {},
  };
});

export const nounEbookProducts: Product[] = books.map(({ key, label, story, bg }) => {
  const id = `nouns-${key}`;
  return {
    id,
    title: `Nouns: ${label} · E-book`,
    blurb: `“${story}” has 10 interactive story pages for practicing ${label.toLowerCase()} nouns.`,
    type: "eBook",
    price: 1,
    emoji: "💻",
    bg,
    pages: "10 story pages",
    format: "Interactive e-book · opens in your browser",
    look: "screen",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg`),
    details: {
      description: `Read “${story}” by Maria Saeed Akif and choose the noun that fits each illustrated sentence. Children can tap or drag their answer and use the read-aloud button.`,
      includes: [
        "Interactive HTML e-book with 10 illustrated story pages",
        "Three word choices per page with feedback",
        "Read-aloud controls and a review screen",
      ],
      forWho: ["Families reading together", "Teachers and teaching assistants", "Speech and language therapists"],
      previews: ["Cover", "Question page", "Right answer", "The end"],
      faq: [
        { q: "How do I open it?", a: "Unzip the download and open the HTML file in your browser." },
      ],
    },
    sold: {},
  };
});
