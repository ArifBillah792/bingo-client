import { LegalPage } from "@/components/public/legal-page";

export const metadata = { title: "Terms and Conditions", description: "The rules for using BinGo." };

const sections = [
  {
    title: "Your account",
    text: "Give correct details when you register, and keep your password private. You are responsible for requests sent from your account. We can deactivate accounts that misuse the service.",
  },
  {
    title: "Pickup requests",
    text: "A request is confirmed only after our team approves it. We may reject a request, and we will tell you the reason.",
    points: [
      "Pickups are available only in our active service areas.",
      "Your preferred date and time are a wish. The operator sets the final schedule.",
      "You can cancel a request at any time before the waste is collected.",
    ],
  },
  {
    title: "What you can hand over",
    text: "Hand over only the waste listed on our Categories page, and keep each category separate. Do not include medical waste, chemicals, explosives or anything that could hurt our operators.",
  },
  {
    title: "Fees and payment",
    text: "The fee shown in a request is an estimate. The final fee is the weight recorded at collection multiplied by the price per kilogram saved with your request.",
    points: [
      "All prices are in Bangladeshi taka (BDT).",
      "Later price changes do not affect requests you already sent.",
      "A payment counts only after the payment gateway confirms it.",
    ],
  },
  {
    title: "After collection",
    text: "Collected waste is handed over to BinGo and cannot be returned, so please check for personal items first. Remove your data from phones, computers and storage devices before you give them to us.",
  },
  {
    title: "Changes to these terms",
    text: "We may update these terms. The date at the top shows the latest version.",
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated="24 December 2026"
      intro="These are the rules for using BinGo. By creating an account, you agree to them."
      sections={sections}
    />
  );
}
