import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "Which kinds of waste do you collect?",
    answer: "Every category we accept is on the Categories page, with examples and the price per kilogram.",
  },
  {
    question: "How is the fee calculated?",
    answer: "You see an estimate based on the weight you enter. The final fee uses the weight our operator records at collection, multiplied by the price per kilogram saved with your request.",
  },
  {
    question: "Can I cancel a pickup?",
    answer: "Yes. You can cancel a request at any time before the waste is collected.",
  },
  {
    question: "When can you pick up?",
    answer: "You choose a date and one of three time slots: 9 AM to 12 PM, 12 to 3 PM, or 3 to 6 PM. Your operator then confirms the schedule.",
  },
  {
    question: "Do I need to sort my waste first?",
    answer: "Please keep each category separate, and keep paper dry. It makes collection faster and lets more of your waste be recycled.",
  },
  {
    question: "Can businesses use BinGo?",
    answer: "Yes. Shops, offices and restaurants request a pickup in the same way as a home.",
  },
];

// <details> opens and closes without JavaScript. The answer fades in when it opens.
export function Faq() {
  return (
    <div className="tone-yellow divide-y overflow-hidden rounded-2xl border bg-card">
      {questions.map(({ question, answer }) => (
        <details key={question} className="group transition-calm open:bg-tone-soft">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-5 text-lg font-medium outline-none transition-calm hover:bg-tone-soft focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset active:text-primary [&::-webkit-details-marker]:hidden">
            {question}
            <ChevronDown className="size-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 text-muted-foreground duration-200 motion-safe:group-open:animate-in motion-safe:group-open:fade-in-0 motion-safe:group-open:slide-in-from-top-2">{answer}</p>
        </details>
      ))}
    </div>
  );
}
