// Real products: three Token Economy kits (15-page A4 printable PDFs).
// Images are rendered from the real PDFs in /public/shop/<id>/ (cover = flat lay, m1..m4 = mockups, 2..4 = real pages).
// The downloadable PDFs are uploaded in the admin panel.
import type { Product } from "./products";

type Kit = {
  id: string; title: string; blurb: string; bg: string; badge?: string; featured?: boolean; letter?: boolean;
  theme: string; levels: string[]; tokens: string; certs: string; who: string; map: string; bank: string;
};

const kits: Kit[] = [
  {
    id: "tokens-nectar-to-honey", title: "Nectar to Honey · Honeycomb Token Economy Kit", bg: "#fdeeb4", featured: true,
    blurb: "A bee-themed token economy in five levels: honey cells, flowers, a honey jar bank and a Honey Shop.",
    theme: "bee", levels: ["Little Bee", "Busy Bee", "Honeycomb", "Honey Jar", "Beekeeper"],
    tokens: "15 honey cells and 12 flowers", certs: "“Buzzing along!” and “Sweet Success!”", who: "Parents, teachers and therapists",
    map: "My Honey Trail", bank: "Honey Jar bank with a Honey Shop and Honey Log",
  },
  {
    id: "tokens-seed-to-bloom", title: "Seed to Bloom · Parent Edition Token Economy Kit", bg: "#d3f8e6",
    blurb: "A garden-themed token economy for families: water drops, leaves, petals and a fruit tree bank.",
    theme: "garden", levels: ["Seed", "Sprout", "Flower", "Fruit Tree", "Gardener"],
    tokens: "12 water drops, 18 leaves, 24 petals and 6 sunshine bonus tokens", certs: "“In Full Bloom!” and “Garden Star!”", who: "Parents and families",
    map: "My Growing Garden map", bank: "Fruit Tree bank with a Garden Market and Bank Book",
  },
  {
    id: "tokens-ground-to-galaxy", title: "Ground to Galaxy · Parent Edition Token Economy Kit", bg: "#e4deff",
    blurb: "A space-themed token economy for families: fuel cells, planets, stars and a Space Station bank.",
    theme: "space", levels: ["Launch Pad", "Orbit", "Constellation", "Space Station", "Commander"],
    tokens: "20 fuel cells, 18 planets, 30 stars and 6 comets", certs: "“Mission Complete!” and “Space Superstar!”", who: "Parents and families",
    map: "My Mission Map", bank: "Space Station star bank with a Space Shop and Star Log",
  },
  {
    id: "tokens-hangar-to-horizon", title: "Hangar to Horizon · Airplane Token Economy Kit", bg: "#d6ecff", letter: true,
    blurb: "An airplane-themed token economy in five levels: passengers, suitcases, a passport bank and a pilot self-check card.",
    theme: "airplane", levels: ["Little Plane", "Pack & Go", "Jumbo Jet", "Passport", "Pilot"],
    tokens: "15 passengers and 15 suitcases", certs: "“Up, Up and Away!” and “Flying Solo!”", who: "Parents, teachers and therapists",
    map: "My Flight Path", bank: "Passport stamp bank with an Airport Shop and Stamp Log",
  },
  {
    id: "tokens-depot-to-destination", title: "Depot to Destination · Train Token Economy Kit", bg: "#ffe0d6", letter: true,
    blurb: "A train-themed token economy in five levels: train cars, tickets, a ticket book bank and a conductor self-check card.",
    theme: "train", levels: ["Little Train", "All Aboard", "Express", "Ticket Book", "Conductor"],
    tokens: "15 train cars and 15 tickets", certs: "“Full Steam Ahead!” and “Destination Reached!”", who: "Parents, teachers and therapists",
    map: "My Train Line", bank: "Ticket Book bank with a Station Shop and Ticket Log",
  },
];

export const tokenKits: Product[] = kits.map((k) => ({
  id: k.id,
  title: k.title,
  blurb: k.blurb,
  type: "Printable",
  price: 8.99,
  emoji: "⭐",
  bg: k.bg,
  pages: "15 pages",
  format: k.letter ? "PDF · US Letter · Print & laminate" : "PDF · A4 · Print & laminate",
  featured: k.featured,
  badge: k.badge,
  look: "flat",
  image: `/shop/${k.id}/cover.jpg`,
  images: [1, 2, 3, 4].map((n) => `/shop/${k.id}/m${n}.jpg`),
  words: k.levels,
  facts: [{ v: "15", l: "pages" }, { v: "5", l: "levels" }, { v: "16", l: "reward cards" }, { v: "2", l: "certificates" }],
  details: {
    description: `${k.title.split(" · ")[0]} is a ${k.theme}-themed token economy system that grows with your child. Start with a 3-token board, move up to 5 and then 10 tokens, then graduate to a ${k.bank.split(" with ")[0]} and a self-check card. Everything is in one 15-page printable PDF: boards, tokens, 16 reward cards, a progress map, two certificates and a quick guide for the grown-up. It is an educational resource, not a treatment plan.`,
    includes: [
      `Five levels: ${k.levels.join(", ")}`,
      "Boards for 3, 5 and 10 tokens (two boards per page)",
      `Tokens to cut out: ${k.tokens}`,
      `${k.bank}`,
      "16 reward cards (12 pictured and 4 blank for your own ideas)",
      `${k.map} to track progress`,
      `Two certificates: ${k.certs}`,
      "Quick guide and rules for the grown-up",
    ],
    forWho: [k.who, "Children who work better with clear, visual goals", "Home, classroom or therapy room use (one licence per family, teacher or therapist)"],
    previews: ["Mockup", "Side angle", "Flat lay", "Sheets"],
    faq: [
      { q: "What do I get?", a: `One 15-page PDF in ${k.letter ? "US Letter" : "A4"} size. Print the pages you need, as many times as you need, for your own child or your own classroom.` },
      { q: "What do I need to print it?", a: "A printer, card stock or paper, scissors, and a laminator or clear sticky film. Velcro dots help the tokens stick to the board and the reward cards." },
      k.letter
        ? { q: "I use A4 paper. Will it work?", a: "Yes. Choose “fit to page” in your print settings. The pages are US Letter, so there will be a small margin at the sides." }
        : { q: "I use US Letter paper. Will it work?", a: "Yes. Choose “fit to page” in your print settings. The pages are A4, so there will be a small margin at the top and bottom." },
      { q: "Is this a therapy or treatment plan?", a: "No. It is an educational resource to support routines and motivation at home or school. It does not replace advice from a doctor or therapist." },
      { q: "What does the licence cover?", a: "A single-user licence: one family, one teacher or one therapist. Please do not resell or share the file." },
      { q: "How do I get my file?", a: "After checkout you get a secure download link on the page. Nothing is shipped. You print it yourself." },
    ],
  },
  sold: {},
}));

// Bundle: the three kits in one ZIP (3 × $8.99 = $26.97, bundle $22.99).
export const tokenBundle: Product = {
  id: "tokens-complete-set",
  title: "Token Economy Kits · Complete Set of 3",
  blurb: "Nectar to Honey, Seed to Bloom and Ground to Galaxy in one download: three themes, 45 pages and 48 reward cards.",
  type: "Bundle",
  price: 22.99,
  emoji: "🎁",
  bg: "#ffdcc7",
  pages: "3 kits · 45 pages",
  format: "ZIP of 3 PDFs · A4",
  featured: true,
  badge: "Save 15%",
  look: "flat",
  image: "/shop/tokens-complete-set/cover.jpg",
  images: [1, 2, 3, 4].map((n) => `/shop/tokens-complete-set/m${n}.jpg`),
  words: ["Honeycomb (bees)", "Garden (plants)", "Galaxy (space)"],
  facts: [{ v: "3", l: "themed kits" }, { v: "45", l: "pages" }, { v: "48", l: "reward cards" }, { v: "6", l: "certificates" }],
  details: {
    description: "All three Token Economy kits in a single download, so you can match the theme to the child. Every kit has the same five-level system (3, 5 and 10 token boards, a bank, and a self-check card), tokens to cut out, 16 reward cards, a progress map, two certificates and a quick guide. It is an educational resource, not a treatment plan.",
    includes: [
      "Nectar to Honey: bee theme with a Honey Jar bank",
      "Seed to Bloom: garden theme with a Fruit Tree bank",
      "Ground to Galaxy: space theme with a Space Station bank",
      "3 PDFs, 15 A4 pages each",
      "48 reward cards in total (36 pictured and 12 blank)",
      "6 certificates in total",
    ],
    forWho: ["Families with more than one child", "Teachers and therapists who want a choice of themes", "Anyone who wants to try a different theme when interest fades"],
    previews: ["All three kits", "Flat lay", "Covers", "Sheets"],
    faq: [
      { q: "What do I get?", a: "One ZIP file with the three PDFs, numbered 1 to 3. Unzip it, then print the pages you need." },
      { q: "Do I save money?", a: "Yes. The three kits sold one by one come to $26.97. The complete set is $22.99." },
      { q: "What do I need to print it?", a: "A printer, card stock or paper, scissors, and a laminator or clear sticky film. Velcro dots help the tokens stick to the board and the reward cards." },
      { q: "I use US Letter paper. Will it work?", a: "Yes. Choose “fit to page” in your print settings. The pages are A4, so there will be a small margin at the top and bottom." },
      { q: "What does the licence cover?", a: "A single-user licence: one family, one teacher or one therapist. Please do not resell or share the files." },
      { q: "How do I get my file?", a: "After checkout you get a secure download link on the page. Nothing is shipped. You print it yourself." },
    ],
  },
  sold: {},
};
