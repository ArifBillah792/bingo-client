import { LegalPage } from "@/components/public/legal-page";

export const metadata = { title: "Privacy Policy", description: "What data BinGo collects and how we use it." };

const sections = [
  {
    title: "What we collect",
    text: "We only ask for what we need to run your account and your pickups.",
    points: [
      "Account details: your name, email address and phone number.",
      "Pickup details: your address, area, preferred time, waste types and any photos or notes you add.",
      "Payment records: the amount, status and transaction number of each payment.",
      "Google login: if you use it, we receive your name, email address and profile picture from Google.",
    ],
  },
  {
    title: "How we use it",
    text: "We use your data to:",
    points: [
      "Create your account and keep it secure.",
      "Approve, schedule and complete your pickups.",
      "Calculate fees and confirm payments.",
      "Tell you when the status of a request changes.",
    ],
  },
  {
    title: "Who can see it",
    text: "Our admins can see requests so they can manage them. An operator sees only the requests assigned to them. We do not sell your data.",
  },
  {
    title: "Services we work with",
    text: "Some tasks are done by other companies, which receive only the data needed for that task.",
    points: [
      "Google, for Google login.",
      "SSLCommerz, for online payments. Your card details go to them, and we never store them.",
      "ImgBB, for storing uploaded images. Please do not upload photos of people or private documents.",
      "Google Gemini, for answers from our AI assistant. Please do not share private information in the chat.",
    ],
  },
  {
    title: "Cookies",
    text: "We use cookies to keep you logged in. We do not use advertising cookies.",
  },
  {
    title: "Your choices",
    text: "You can ask us for a copy of your data, a correction, or the removal of your account. We may need to keep collection and payment records.",
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="24 December 2026"
      intro="This page explains what BinGo knows about you, why we need it and who can see it."
      sections={sections}
    />
  );
}
