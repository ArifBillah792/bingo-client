import { Reveal } from "@/components/public/reveal";
import { cn } from "@/lib/utils";

// Same width and side space for every public section
export function Container({ className, ...props }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)} {...props} />;
}

// reveal: the content appears softly when it is scrolled into view
export function Section({ className, reveal, children, ...props }) {
  return (
    <section className={cn("py-16 lg:py-24", className)} {...props}>
      <Container>{reveal ? <Reveal>{children}</Reveal> : children}</Container>
    </section>
  );
}

export function SectionHeading({ title, text, className }) {
  return (
    <div className={cn("mb-10 max-w-2xl", className)}>
      <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-lg text-pretty">{text}</p>}
    </div>
  );
}
