"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiData } from "@/lib/use-api-data";

// Grey boxes in the shape of the page, so nothing jumps when the numbers arrive
function DashboardSkeleton({ cardCount }) {
  return (
    <div role="status" aria-label="Loading" className="space-y-5">
      <Skeleton className="h-36 rounded-xl" />
      <div className="grid gap-3 min-[360px]:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        {Array.from({ length: cardCount }, (_, index) => (
          <Skeleton key={index} className="h-28 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Skeleton className="h-80 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  );
}

// Loads the numbers of one dashboard. children is a function that draws them:
// <DashboardPage path="/dashboard" ...>{(data) => <StatCards ... />}</DashboardPage>
// action is a function too: it gets the data, or undefined while loading.
export function DashboardPage({ path, title, text, action, cardCount, children }) {
  const { data, error, loading, reload } = useApiData(path);

  return (
    <div className="space-y-5">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold wrap-anywhere sm:text-3xl">{title}</h1>
          {/* Phones save this space, so the summary cards are higher up */}
          <p className="mt-1 hidden text-muted-foreground sm:block">{text}</p>
        </div>
        {action?.(data)}
      </div>

      {loading ? (
        <DashboardSkeleton cardCount={cardCount} />
      ) : error ? (
        <Card role="alert" className="items-center gap-3 p-10 text-center">
          <p className="text-destructive">{error}</p>
          <Button variant="outline" onClick={reload}>
            Try again
          </Button>
        </Card>
      ) : (
        children(data)
      )}
    </div>
  );
}
