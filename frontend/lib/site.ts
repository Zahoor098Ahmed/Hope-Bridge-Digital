// Company-wide settings. Replace the placeholder contact details before launch.
// Set NEXT_PUBLIC_SITE_URL (e.g. https://www.yourdomain.com) in Vercel once the real domain is connected.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` || "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "Hope Bridge Digital",
  tagline: "Gentle technology that helps every child be heard.",
  // Shown by Google under the site name, so keep it under 160 characters.
  description:
    "Calm apps, e-books, printables and token economy kits for autistic children and children with speech, language and attention needs, in English and Arabic.",
  // TODO: replace with the real inbox before launch.
  email: "hello@hopebridgedigital.com",
};
