import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "What happens if a Hope Bridge Digital download is broken, wrong or charged twice.",
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refund policy"
      intro="Our products are digital files that you can download as soon as you pay."
      sections={[
        ["Change of mind", [
          "Because a download can't be returned, we don't give refunds for a change of mind. Please read the product page and look at the preview pictures before you buy.",
        ]],
        ["When we will help", [
          "If a file is broken, won't open, isn't what the product page described, or you were charged twice, write to us within 30 days. We will send you a working file or give you your money back.",
        ]],
        ["What to send us", [
          "Your order number, the email address you used and a short note about the problem.",
        ]],
        ["Your legal rights", [
          "Nothing here takes away rights that your local law gives you.",
        ]],
      ]}
    />
  );
}
