import { Container } from "@/components/public/section";
import { Reveal } from "@/components/public/reveal";
import { cn } from "@/lib/utils";

// Background of a section, and the same color for its curved top edge
const colors = {
  paper: ["bg-background", "fill-background"],
  cream: ["tone-yellow bg-tone-soft", "fill-tone-soft"],
  mint: ["tone-green bg-tone-soft", "fill-tone-soft"],
  yellow: ["tone-yellow bg-tone text-tone-foreground", "fill-tone"],
  green: ["tone-green bg-tone text-tone-foreground", "fill-tone"],
  forest: ["tone-forest bg-tone text-tone-foreground", "fill-tone"],
  dark: ["tone-dark bg-tone text-tone-foreground", "fill-tone"],
};

const edges = {
  wave: "M-20 60C220 0 460 -4 720 45S1200 110 1460 40",
  swell: "M-20 30C260 110 520 104 760 50S1220 -10 1460 55",
  hill: "M-20 100C340 -28 1100 -28 1460 100",
};

// One colored section of a public page. Its top edge lies over the section above it.
// road: draws a street along that edge.
export function Band({ color, edge, road, className, children, ...props }) {
  const [background, fill] = colors[color];
  const line = edges[edge];

  return (
    <section className={cn("relative pt-14 pb-32 lg:pt-20 lg:pb-48", background, className)} {...props}>
      {line && (
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-x-0 bottom-full -mb-px h-14 w-full overflow-visible sm:h-20 lg:h-28", fill)}
        >
          <path d={`${line}V101H-20Z`} />
          {road && (
            <g fill="none">
              {/* non-scaling-stroke keeps the road equally wide on every screen */}
              <path d={line} stroke="#14251C" strokeWidth="30" vectorEffect="non-scaling-stroke" />
              <path d={line} stroke="#FFC93C" strokeWidth="3" strokeDasharray="20 16" vectorEffect="non-scaling-stroke" />
            </g>
          )}
        </svg>
      )}
      <Container>
        <Reveal>{children}</Reveal>
      </Container>
    </section>
  );
}

export function BigHeading({ title, text, className }) {
  return (
    <div className={cn("mb-10 max-w-4xl lg:mb-14", className)}>
      <h2 className="text-4xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg text-pretty sm:text-xl">{text}</p>}
    </div>
  );
}
