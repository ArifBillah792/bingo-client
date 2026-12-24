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

// <details> opens and closes without JavaScript
export function Faq() {
  return (
    <div className="divide-y rounded-2xl border bg-card">
      {questions.map(({ question, answer }) => (
        <details key={question} className="group px-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {question}
            <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-5 text-muted-foreground">{answer}</p>
        </details>
      ))}
    </div>
  );
}
