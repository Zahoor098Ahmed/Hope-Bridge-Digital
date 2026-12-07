// Real products: five Token Economy kits, each sold in US Letter and in A4.
// The US Letter listing (`tokens-<kit>`) is the one shown on the shop's "All" tab; the A4 listing (`tokens-<kit>-a4`) shows on the Token Economy tab.
// Images are rendered from the real PDFs in /public/shop/<id>/ (cover = fan of pages, m1..m4 = mockups, 2..4 = real pages).
// The downloadable PDFs are uploaded in the admin panel.
import type { Product } from "./products";

type Kit = {
  id: string; title: string; blurb: string; bg: string; featured?: boolean;
  /** the 27-page kits also have planning tools, tracking sheets and a certificate for every level */
  full?: { planning: string; tracking: string };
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
    id: "tokens-seed-to-bloom", title: "Seed to Bloom · Garden Token Economy Kit", bg: "#d3f8e6",
    blurb: "A garden-themed token economy in five levels: water drops, leaves, petals and a fruit tree bank.",
    theme: "garden", levels: ["Seed", "Sprout", "Flower", "Fruit Tree", "Gardener"],
    tokens: "12 water drops, 18 leaves, 24 petals and 6 sunshine bonus tokens", certs: "four level-up certificates, “In Full Bloom!” and “Garden Star!”", who: "Parents, teachers and therapists",
    map: "My Growing Garden map", bank: "Fruit Tree bank with a Garden Market and Bank Book",
    full: { planning: "My Garden Plan, Goal Grower, Reward Finder and Preference Check", tracking: "weekly log, session data sheet, growth graph, check sheet and notes home" },
  },
  {
    id: "tokens-ground-to-galaxy", title: "Ground to Galaxy · Space Token Economy Kit", bg: "#e4deff",
    blurb: "A space-themed token economy in five levels: fuel cells, planets, stars and a Space Station bank.",
    theme: "space", levels: ["Launch Pad", "Orbit", "Constellation", "Space Station", "Commander"],
    tokens: "20 fuel cells, 18 planets, 30 stars and 6 comets", certs: "four level-up certificates, “Mission Complete!” and “Space Superstar!”", who: "Parents, teachers and therapists",
    map: "My Mission Map", bank: "Space Station star bank with a Space Shop and Star Log",
    full: { planning: "My Mission Plan, Goal Builder, Reward Finder and Preference Check", tracking: "weekly log, session data sheet, progress graph, check sheet and mission reports" },
  },
  {
    id: "tokens-hangar-to-horizon", title: "Hangar to Horizon · Airplane Token Economy Kit", bg: "#d6ecff",
    blurb: "An airplane-themed token economy in five levels: passengers, suitcases, a passport bank and a pilot self-check card.",
    theme: "airplane", levels: ["Little Plane", "Pack & Go", "Jumbo Jet", "Passport", "Pilot"],
    tokens: "15 passengers and 15 suitcases", certs: "“Up, Up and Away!” and “Flying Solo!”", who: "Parents, teachers and therapists",
    map: "My Flight Path", bank: "Passport stamp bank with an Airport Shop and Stamp Log",
  },
  {
    id: "tokens-depot-to-destination", title: "Depot to Destination · Train Token Economy Kit", bg: "#ffe0d6",
    blurb: "A train-themed token economy in five levels: train cars, tickets, a ticket book bank and a conductor self-check card.",
    theme: "train", levels: ["Little Train", "All Aboard", "Express", "Ticket Book", "Conductor"],
    tokens: "15 train cars and 15 tickets", certs: "“Full Steam Ahead!” and “Destination Reached!”", who: "Parents, teachers and therapists",
    map: "My Train Line", bank: "Ticket Book bank with a Station Shop and Ticket Log",
  },
];

function listing(k: Kit, size: "US Letter" | "A4"): Product {
  const a4 = size === "A4";
  const id = a4 ? `${k.id}-a4` : k.id;
  const other = a4 ? "US Letter" : "A4";
  const pages = k.full ? 27 : 15;
  const certificates = k.full ? 6 : 2;
  return {
  id,
  title: `${k.title} · ${size}`,
  blurb: k.blurb,
  type: "Token Economy",
  price: 1,
  emoji: "⭐",
  bg: k.bg,
  pages: `${pages} pages`,
  format: `PDF · ${size} · Print & laminate`,
  featured: !a4 && k.featured,
  badge: size,
  paper: { size, twin: a4 ? k.id : `${k.id}-a4`, alt: a4 },
  look: "flat",
  image: `/shop/${id}/cover.jpg`,
  images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg`),
  words: k.levels,
  facts: [{ v: String(pages), l: "pages" }, { v: "5", l: "levels" }, { v: "16", l: "reward cards" }, { v: String(certificates), l: "certificates" }],
  details: {
    description: `${k.title.split(" · ")[0]} is a ${k.theme}-themed token economy system that grows with your child. Start with a 3-token board, move up to 5 and then 10 tokens, then graduate to a ${k.bank.split(" with ")[0]} and a self-check card. Everything is in one ${pages}-page printable ${size} PDF: boards, tokens, 16 reward cards, a progress map, ${k.full ? "six certificates, planning tools, tracking sheets" : "two certificates"} and a quick guide for the grown-up. It is an educational resource, not a treatment plan.`,
    includes: [
      `Five levels: ${k.levels.join(", ")}`,
      "Boards for 3, 5 and 10 tokens",
      `Tokens to cut out: ${k.tokens}`,
      `${k.bank}`,
      "16 reward cards (12 pictured and 4 blank for your own ideas)",
      `${k.map} to track progress`,
      k.full ? `Six certificates: ${k.certs}` : `Two certificates: ${k.certs}`,
      ...(k.full ? [`Planning tools: ${k.full.planning}`, `Tracking sheets: ${k.full.tracking}`] : []),
      "Quick guide and rules for the grown-up",
    ],
    forWho: [k.who, "Children who work better with clear, visual goals", "Home, classroom or therapy room use (one licence per family, teacher or therapist)"],
    previews: ["Mockup", "Side angle", "Flat lay", "Sheets"],
    faq: [
      { q: "What do I get?", a: `One ${pages}-page PDF in ${size} size. Print the pages you need, as many times as you need, for your own child or your own classroom.` },
      { q: "What do I need to print it?", a: "A printer, card stock or paper, scissors, and a laminator or clear sticky film. Velcro dots help the tokens stick to the board and the reward cards." },
      { q: `I use ${other} paper. Which one do I buy?`, a: `Buy the ${other} version of this kit: use the paper size buttons near the top of this page. It has the same pages, sized for ${other}.` },
      { q: "Is this a therapy or treatment plan?", a: "No. It is an educational resource to support routines and motivation at home or school. It does not replace advice from a doctor or therapist." },
      { q: "What does the licence cover?", a: "A single-user licence: one family, one teacher or one therapist. Please do not resell or share the file." },
      { q: "How do I get my file?", a: "After checkout you get a secure download link on the page. Nothing is shipped. You print it yourself." },
    ],
  },
  sold: {},
  };
}

export const tokenKits: Product[] = kits.flatMap((k) => [listing(k, "US Letter"), listing(k, "A4")]);

// Bundle: all five kits, in both paper sizes, in one ZIP ($5).
export const tokenBundle: Product = {
  id: "tokens-complete-set",
  title: "Token Economy Kits · Complete Set of 5",
  blurb: "All five themed Token Economy kits in one download: Honey, Garden, Galaxy, Airplane and Train, each in US Letter and A4.",
  type: "Bundle",
  price: 5,
  emoji: "🎁",
  bg: "#ffdcc7",
  pages: "5 kits · 99 pages",
  format: "ZIP of 10 PDFs · US Letter & A4",
  featured: true,
  badge: "All 5 Kits",
  look: "flat",
  image: "/shop/tokens-nectar-to-honey/cover.jpg",
  images: [
    "/shop/tokens-nectar-to-honey/cover.jpg",
    "/shop/tokens-seed-to-bloom/cover.jpg",
    "/shop/tokens-ground-to-galaxy/cover.jpg",
    "/shop/tokens-hangar-to-horizon/cover.jpg",
    "/shop/tokens-depot-to-destination/cover.jpg",
  ],
  words: ["Honeycomb (bees)", "Garden (plants)", "Galaxy (space)", "Airplane (flight)", "Train (railway)"],
  facts: [{ v: "5", l: "themed kits" }, { v: "99", l: "pages" }, { v: "80", l: "reward cards" }, { v: "18", l: "certificates" }],
  details: {
    description: "All five Token Economy kits in a single download, so you can match the theme to the child. Every kit has the same five-level system (3, 5 and 10 token boards, a bank, and a self-check card), tokens to cut out, 16 reward cards, a progress map, certificates and a quick guide. Seed to Bloom and Ground to Galaxy also have planning tools and tracking sheets. You get every kit in both US Letter and A4. It is an educational resource, not a treatment plan.",
    includes: [
      "Nectar to Honey: bee theme with a Honey Jar bank",
      "Seed to Bloom: garden theme with a Fruit Tree bank",
      "Ground to Galaxy: space theme with a Space Station bank",
      "Hangar to Horizon: airplane theme with a Passport stamp bank",
      "Depot to Destination: train theme with a Ticket Book bank",
      "10 PDFs: every kit in US Letter and in A4",
      "99 pages per paper size: Seed to Bloom and Ground to Galaxy have 27 pages, the others 15",
      "80 reward cards in total (60 pictured and 20 blank)",
      "18 certificates in total",
    ],
    forWho: ["Families with more than one child", "Teachers and therapists who want a choice of themes", "Anyone who wants to try a different theme when interest fades"],
    previews: ["Honeycomb", "Garden", "Galaxy", "Airplane", "Train"],
    faq: [
      { q: "What do I get?", a: "One ZIP file with ten PDFs: the five kits, numbered 1 to 5, each in US Letter and in A4. Unzip it, then print the pages you need." },
      { q: "What do I need to print it?", a: "A printer, card stock or paper, scissors, and a laminator or clear sticky film. Velcro dots help the tokens stick to the board and the reward cards." },
      { q: "I use A4 or US Letter paper. Will it work?", a: "Yes. The download has every kit in both sizes, so open the one that matches your paper." },
      { q: "What does the licence cover?", a: "A single-user licence: one family, one teacher or one therapist. Please do not resell or share the files." },
      { q: "How do I get my file?", a: "After checkout you get a secure download link on the page. Nothing is shipped. You print it yourself." },
    ],
  },
  sold: {},
};
