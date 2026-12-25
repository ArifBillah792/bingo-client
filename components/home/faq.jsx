import { Plus } from "lucide-react";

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
    <div className="grid gap-3">
      {questions.map(({ question, answer }) => (
        <details key={question} className="tone-yellow group rounded-2xl bg-card text-card-foreground transition-calm open:bg-tone">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-heading text-xl font-bold sm:text-2xl outline-none transition-calm focus-visible:ring-3 focus-visible:ring-accent focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
            {question}
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tone text-tone-foreground transition-transform group-open:bg-card duration-200 group-open:rotate-45">
              <Plus className="size-5" />
            </span>
          </summary>
          <p className="px-5 pb-6 text-lg duration-200 motion-safe:group-open:animate-in motion-safe:group-open:fade-in-0 motion-safe:group-open:slide-in-from-top-2">{answer}</p>
        </details>
      ))}
    </div>
  );
}
