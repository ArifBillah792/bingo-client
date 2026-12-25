import { cn } from "@/lib/utils";

// Same width and side space on every public page
export function Container({ className, ...props }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6", className)} {...props} />;
}

export function SectionHeading({ title, text, className }) {
  return (
    <div className={cn("mb-10 max-w-2xl", className)}>
      <h2 className="text-4xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-5xl">{title}</h2>
      {text && <p className="mt-3 text-lg text-pretty">{text}</p>}
    </div>
  );
}
