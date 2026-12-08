import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for using the Hope Bridge Digital website and our e-books, printables and token economy kits.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro="By using this website or buying from our shop, you agree to these simple rules."
      sections={[
        ["What we sell", [
          "Our shop sells digital files: e-books, printables, token economy kits and bundles. Nothing is shipped to you. Prices are in US dollars.",
        ]],
        ["How you may use the files", [
          "You may use and print them for your own home, classroom or therapy sessions.",
          "Please don't resell them, share the files with others or post them online.",
        ]],
        ["Downloading", [
          "Your download links appear after payment. Links last 30 days, your order page lasts 90 days, and each file can be downloaded up to 10 times. Please save a copy on your own device.",
        ]],
        ["Not medical advice", [
          "Our apps and materials support communication, learning and therapy. They don't diagnose, treat or cure anything, and they don't replace advice from a qualified professional.",
        ]],
        ["Our content", [
          "The text, pictures, designs and files on this website belong to Hope Bridge Digital or its creators.",
        ]],
        ["Changes", [
          "We may update these rules. The date at the top shows the latest version. Nothing here takes away rights that your local law gives you.",
        ]],
      ]}
    />
  );
}
