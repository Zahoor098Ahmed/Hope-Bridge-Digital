// HopeBridge Digital Grammar Series · Pronouns: nine print-and-play storybooks with velcro word cards.
// Page previews are rendered from the real PDFs in /public/shop/grammar-pronouns-<type>/.
// The downloadable PDFs are uploaded in the admin panel (Shop → product → file).
import type { Product } from "./products";

type Spec = { key: string; label: string; sub: string; words: string[]; tint: string; rule: string };

const specs: Spec[] = [
  { key: "personal", label: "Personal", sub: "He, She, It, They", words: ["He", "She", "It", "They"], tint: "#e4deff", rule: "Personal pronouns take the place of a name. Say he for a boy, she for a girl, it for a thing, and they for more than one." },
  { key: "possessive", label: "Possessive", sub: "His, Hers, Theirs", words: ["his", "hers", "theirs"], tint: "#ffe3ea", rule: "Possessive pronouns tell who something belongs to. The ball is his, the kite is hers, and the basket is theirs." },
  { key: "demonstrative", label: "Demonstrative", sub: "This, That, These, Those", words: ["This", "That", "These", "Those"], tint: "#d9f3ff", rule: "This and these point to things that are near. That and those point to things far away. This and that are for one; these and those are for more than one." },
  { key: "interrogative", label: "Interrogative", sub: "Who Is It? What Is It?", words: ["Who", "What"], tint: "#fdeeb4", rule: "Interrogative pronouns ask questions. Ask who for a person or an animal, and what for a thing." },
  { key: "relative", label: "Relative", sub: "Who or Which?", words: ["who", "which"], tint: "#d8f5e3", rule: "Relative pronouns join two ideas. Use who for people and animals, and which for things." },
  { key: "indefinite", label: "Indefinite", sub: "Everyone and Nobody", words: ["Everyone", "Nobody", "something", "nothing"], tint: "#ffe9d6", rule: "Indefinite pronouns do not name an exact person or thing. Everyone means all the people, nobody means no people, something means a thing, and nothing means no thing." },
  { key: "reciprocal", label: "Reciprocal", sub: "Friends Help Each Other", words: ["each other", "one another"], tint: "#fbe0f4", rule: "Reciprocal pronouns show that people do the same thing to each other. Say each other for two, and one another for more than two." },
  { key: "reflexive", label: "Reflexive", sub: "Look at Yourself!", words: ["himself", "herself", "themselves"], tint: "#e0ecff", rule: "Reflexive pronouns end in -self or -selves. Omar sees himself, Sara sees herself, and they see themselves." },
  { key: "distributive", label: "Distributive", sub: "Each or Neither?", words: ["Each", "Neither"], tint: "#e7f5c9", rule: "Distributive pronouns talk about people or things one at a time. Each of them means every one, and neither of them means not this one and not that one." },
];

const faq = [
  { q: "What do I need to make the book?", a: "Card stock, a laminator or clear sticky film, velcro dots (rough and soft sides), scissors and 2 or 3 binder rings. The word-card page inside the PDF has the three setup steps." },
  { q: "Who is it for?", a: "Early learners reading together with a grown-up. To make it easier, take one card off the strip so there are only two to choose from. To make it harder, ask the child to say the word before picking a card." },
  { q: "How many word cards are there?", a: "30 cards in total, three for every fill-in page. Each card shows its page number, so they are easy to sort and put back." },
  { q: "No velcro. Can we still use it?", a: "Yes. The child can point to, circle or write the right word instead." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. The PDF can be printed as many times as needed for one child or one classroom, but please do not resell or share the file." },
];

export const grammarPronounProducts: Product[] = specs.map((s, i) => {
  const id = `grammar-pronouns-${s.key}`;
  return {
    id,
    title: `Pronouns: ${s.label}`,
    blurb: `${s.sub}. A print-and-play storybook with 10 fill-in pages and 30 velcro word cards. Book ${i + 1} of 9 in the Grammar Series.`,
    type: "Printable",
    price: 3.99,
    emoji: "📘",
    bg: s.tint,
    pages: "13 pages",
    format: "PDF · Print & velcro",
    ...(i === 0 ? { badge: "Start here" } : {}),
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
