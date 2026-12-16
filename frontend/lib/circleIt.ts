// "Circle It!" by Maria Saeed Akif: an interactive e-book and the same book as a printable in two paper sizes.
// It has its own category in the shop. Images in /public/shop/<id>/ are rendered from the real book.
// The download files are uploaded in the admin panel.
import type { Product } from "./products";

const CHAPTERS = "Things (-thing), People (-one, -body), Places (-where) and Time";
const BLURB = "A picture guide to every, some, any and no words: everything, someone, anywhere, never and all their friends.";
const WHO = ["Children aged 6 and up", "Teens and adults learning English (Level 2 pages)", "Parents, teachers and therapists"];

function listing(id: string, edition: string, extra: Partial<Product> & Pick<Product, "type" | "pages" | "format" | "details">): Product {
  return {
    id,
    title: `Circle It! · ${edition}`,
    blurb: BLURB,
    price: 1,
    emoji: "⭕",
    bg: "#fdeeb4",
    look: "flat",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg`),
    words: ["everything", "someone", "anywhere", "never"],
    sold: {},
    ...extra,
  };
}

const ebook = listing("circle-it-ebook", "Interactive E-book", {
  type: "eBook",
  pages: "Interactive e-book",
  format: "HTML · opens in any browser",
  featured: true,
  details: {
    description: "Circle It! shows every, some, any and no words with pictures and four simple marks. Tap a picture or sentence to hear it, tap to answer the questions and earn stars, then print a certificate.",
    includes: ["The picture key: four marks to learn once", `Chapters: ${CHAPTERS}`, "Tap-to-hear words and sentences", "50 questions with stars", "Level 2 pages for older learners", "A printable certificate"],
    forWho: WHO,
    previews: ["Cover", "The picture key", "Things", "Time"],
    faq: [{ q: "How do I open the e-book?", a: "Unzip the download and open the HTML file in your web browser. It works on a computer, tablet or phone." }],
  },
});

function printable(size: "US Letter" | "A4"): Product {
  const a4 = size === "A4";
  const id = a4 ? "circle-it-printable-a4" : "circle-it-printable";
  return listing(id, `Printable · ${size}`, {
    type: "Printable",
    pages: "25 pages",
    format: `PDF · ${size}`,
    badge: size,
    // alt: false on both, so both sizes are listed; `twin` adds the size switch on the product page
    paper: { size, twin: a4 ? "circle-it-printable" : "circle-it-printable-a4", alt: false },
    details: {
      description: `The Circle It! picture book as a 25-page printable PDF on ${size} paper, with practice pages, a review quiz, flashcards and a certificate.`,
      includes: ["The picture key: four marks to learn once", `Chapters: ${CHAPTERS}`, "The big picture table", "Level 2 pages: some- or any-, and fix the mistakes", "Review quiz with answers", "Flashcards to cut out", "A certificate"],
      forWho: WHO,
      previews: ["Cover and contents", "Things and People", "Flashcards", "Practice and certificate"],
      faq: [{ q: "Can I print it more than once?", a: "Yes. You may print copies for your own family or classroom." }],
    },
  });
}

export const circleItProducts: Product[] = [ebook, printable("A4"), printable("US Letter")];
