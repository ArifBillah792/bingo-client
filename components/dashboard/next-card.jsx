import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Frame of the "What to do next" card at the top of every dashboard.
// The light green separates it from the white cards below.
export function NextCard({ title = "What to do next", children }) {
  return (
    <Card className="gap-2 bg-tone-soft ring-primary/20">
      <CardHeader>
        <CardTitle className="text-lg font-bold wrap-anywhere">
          <h2>{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

// One white row that opens the page where the work is done
export function NextLink({ href, className, children }) {
  return (
    <Link
      href={href}
      className={cn(
        "flex min-h-11 items-center gap-2 rounded-lg border bg-card px-3 py-1.5 transition-calm hover:border-primary/50 hover:bg-primary/5",
        className
      )}
    >
      {children}
      <ChevronRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-primary" />
    </Link>
  );
}

// How many things wait for one kind of work: "3 fees to confirm".
// label: [text for one, text for more]
export function TaskLink({ href, count, label: [one, many] }) {
  return (
    <NextLink href={href}>
      <span className="font-heading text-lg font-bold text-primary tabular-nums">{count}</span>
      <span className="min-w-0 leading-tight">{count === 1 ? one : many}</span>
    </NextLink>
  );
}
