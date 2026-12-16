import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Hope Bridge Digital collects on this website, why, and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="This page explains what this website collects and why. The website and shop are meant to be used by adults: parents, teachers and therapists."
      sections={[
        ["What you give us", [
          "When you buy or get a free download: your name, email address and what you chose. We use them to deliver your files and help with your order. For free downloads, we also send one thank-you email with an optional request for feedback about the resource. This does not subscribe you to marketing emails.",
          "When you use the contact form: your name, email address, message and the choices you make on the form, so we can answer you.",
          "When you join our list: your email address, so we can send news. You can leave the list at any time by writing to us.",
          "Please don't send us private information about a child, such as a diagnosis or medical records.",
        ]],
        ["Payments", [
          "PayPal handles every payment. We never see or store your card details. PayPal may share your name and email address with us, and it has its own privacy policy.",
        ]],
        ["What stays on your device", [
          "Your browser remembers your cart, your name and email at checkout, and your display settings (calm mode and theme). Clearing your browser data removes them.",
          "We don't use advertising or tracking cookies. A sign-in cookie is used only for our own staff.",
        ]],
        ["Who helps us run the site", [
          "We use outside services to host the website, store its data, take payments (PayPal) and send email. They handle your information only as needed for that job. We don't sell your information.",
        ]],
        ["How long we keep it, and your choices", [
          "We keep order records for as long as we need them for support and accounting. You can ask us to see, correct or delete your information, and we will do so unless the law requires us to keep it.",
        ]],
      ]}
    />
  );
}
