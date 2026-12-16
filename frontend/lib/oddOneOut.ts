// "Odd One Out!" by Maria Saeed Akif: six levels of picture puzzles, each as an interactive e-book and an A4 printable.
// It has its own category in the shop. Images in /public/shop/<id>/ are rendered from the real books and PDFs.
// The download files are uploaded in the admin panel.
import type { Product } from "./products";

interface Level {
  name: string;
  ages: string;
  bg: string;
  blurb: string;
  learn: string;
  learnPreview: string;
  words: string[];
}

const LEVELS: Level[] = [
  { name: "Colours", ages: "3+", bg: "#ffebee", blurb: "Find the picture that is a different colour.", learn: "A colours page to hear and say", learnPreview: "Colours", words: ["red", "blue", "yellow"] },
  { name: "Shapes and Sizes", ages: "3–4", bg: "#fff3e0", blurb: "Find the different shape or size.", learn: "A shapes and sizes page to hear and trace", learnPreview: "Shapes and sizes", words: ["circle", "square", "big"] },
  { name: "Groups", ages: "4–5", bg: "#fffde7", blurb: "Find the one that doesn’t belong to the group.", learn: "A groups page: fruit, animals, vehicles and more", learnPreview: "Groups", words: ["fruit", "animals", "toys"] },
  { name: "Clever Clues", ages: "5–6", bg: "#e8f5e9", blurb: "Same group, smaller clue: where does it live, what does it do?", learn: "A clue words page", learnPreview: "Clue words", words: ["fly", "hot", "alive"] },
  { name: "Count It", ages: "5–7", bg: "#e3f2fd", blurb: "Count spots, legs, sides and dots to find the odd one out.", learn: "A things to count page", learnPreview: "Things to count", words: ["dots", "legs", "sides"] },
  { name: "Think Harder", ages: "7+ and adults", bg: "#f3e5f5", blurb: "Hidden rules for sharp minds: sounds, letters, numbers and turns.", learn: "A hidden rules page", learnPreview: "Hidden rules", words: ["rhymes", "vowels", "even"] },
];

const ebooks: Product[] = LEVELS.map((level, i) => {
  const n = i + 1;
  const id = `odd-one-out-level-${n}-ebook`;
  const why = n > 1; // the level 1 e-book has no "why" question
  return {
    id,
    title: `Odd One Out! · Level ${n}: ${level.name} · Interactive E-book`,
    type: "eBook",
    blurb: `${level.blurb} Ages ${level.ages}.`,
    price: 1,
    pages: "Interactive e-book",
    format: "HTML · opens in any browser",
    emoji: "🔍",
    bg: level.bg,
    look: "flat",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((m) => `/shop/${id}/m${m}.jpg`),
    words: level.words,
    sold: {},
    details: {
      description: `Level ${n} of Odd One Out!, a six-level series of picture puzzles. ${level.blurb} Tap the picture that is different${why ? ", then choose why" : ""}, win stars and print a certificate.`,
      includes: ["16 picture puzzles", level.learn, why ? "A “Why is it different?” question after each puzzle" : "A short reason shown after each puzzle", "Read-aloud button and stars", "A printable certificate"],
      forWho: [level.ages === "7+ and adults" ? "Children aged 7 and up, and adults" : `Children aged ${level.ages}`, "Parents, teachers and therapists"],
      previews: ["Cover", level.learnPreview, "A puzzle", "Certificate"],
      faq: [{ q: "How do I open the e-book?", a: "Unzip the download and open the HTML file in your web browser. It works on a computer, tablet or phone." }],
    },
  };
});

const printables: Product[] = LEVELS.map((level, i) => {
  const n = i + 1;
  const id = `odd-one-out-level-${n}-printable-a4`;
  return {
    id,
    title: `Odd One Out! · Level ${n}: ${level.name} · Printable · A4`,
    type: "Printable",
    blurb: `${level.blurb} Print, circle and say why. Ages ${level.ages}.`,
    price: 1,
    pages: "11 pages",
    format: "PDF · A4",
    badge: "A4",
    emoji: "🔍",
    bg: level.bg,
    look: "flat",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((m) => `/shop/${id}/m${m}.jpg`),
    words: level.words,
    sold: {},
    details: {
      description: `Level ${n} of Odd One Out!, a six-level series of picture puzzles, to print on A4 paper. ${level.blurb} Circle the odd one out, then say why.`,
      includes: ["16 picture puzzles", level.learnPreview + " learning page", "How to play, with a note for grown-ups", "A “Make your own” page", "A certificate and answers"],
      forWho: [level.ages === "7+ and adults" ? "Children aged 7 and up, and adults" : `Children aged ${level.ages}`, "Parents, teachers and therapists"],
      previews: ["How to play and " + level.learnPreview.toLowerCase(), "Puzzles 1–8", "Puzzles 9–16", "Certificate and answers"],
      faq: [{ q: "Can I print it more than once?", a: "Yes. You may print copies for your own family or classroom." }],
    },
  };
});

export const oddOneOutProducts: Product[] = [...ebooks, ...printables];
