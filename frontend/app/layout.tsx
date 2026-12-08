import type { Metadata, Viewport } from "next";
import { Lilita_One, Nunito } from "next/font/google";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ChromeGate } from "@/components/ChromeGate";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { MovieLoader } from "@/components/MovieLoader";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

// Lilita One (playful, chunky kids display) for headings; Nunito (rounded humanist sans) for reading and UI.
const lilita = Lilita_One({ subsets: ["latin"], weight: "400", variable: "--font-lilita" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-nunito" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Apps and books for autistic children`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["autism app", "AAC app", "Arabic AAC", "Arabic autism app", "speech delay", "special education", "attention training", "Angel Talk", "BloomLearn", "Bloom Focus", "token economy", "grammar printables", "autism e-books", "Hope Bridge", "Hope Bridge Digital"],
  applicationName: site.name,
  // Paste the code from Google Search Console into GOOGLE_SITE_VERIFICATION to prove you own the site.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    siteName: site.name,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  themeColor: "#fffdf5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // overflow-x-clip: the page can never be dragged sideways on phones, even if a child is too wide.
    <html lang="en" className={`${lilita.variable} ${nunito.variable} overflow-x-clip`} data-calm="false" suppressHydrationWarning>
      <head>
        {/* Apply calm mode and saved theme before paint so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("hb-calm")==="true")document.documentElement.dataset.calm="true";var q=new URLSearchParams(location.search).get("theme");if(q==="dark"||q==="light")localStorage.setItem("hb-theme",q);var t=localStorage.getItem("hb-theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){}`,
          }}
        />
        <noscript><style>{".hl,.hi,.sun-rise{opacity:1!important}"}</style></noscript>
      </head>
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="absolute top-2 -left-[999px] z-[100] rounded-full bg-ink px-5 py-2.5 text-bg focus:left-4"
        >
          Skip to content
        </a>
        <MovieLoader />
        <CartProvider>
          <SmoothScroll />
          <ChromeGate><Header /></ChromeGate>
          <main id="main">{children}</main>
          <ChromeGate><Footer /></ChromeGate>
        </CartProvider>
      </body>
    </html>
  );
}
