import { cn } from "@/lib/utils";

// A strong colored card with a large icon. tone: one of the classes in lib/tones.js.
export function ColorCard({ icon: Icon, title, text, tone }) {
  return (
    <li
      className={cn(
        "group flex flex-col gap-8 rounded-3xl bg-tone p-5 text-tone-foreground transition-calm motion-safe:hover:-translate-y-1 sm:justify-between sm:p-6",
        tone
      )}
    >
      <Icon className="size-12 transition-calm motion-safe:group-hover:scale-115" strokeWidth={1.75} aria-hidden="true" />
      <div>
        <h3 className="text-2xl leading-tight font-extrabold">{title}</h3>
        <p className="mt-2">{text}</p>
      </div>
    </li>
  );
}
