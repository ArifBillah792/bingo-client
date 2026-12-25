import { Suspense } from "react";
import { cardGridClass } from "@/components/public/category-card";
import { EmptyState, LoadError } from "@/components/public/load-states";
import { Skeleton } from "@/components/ui/skeleton";
import { getCategories } from "@/lib/public-api";

// Loads the active categories and handles loading, error and empty.
// Each page passes a function that draws the finished list.
// fallback: what shows while loading, for lists with other cards.
export function CategoryGrid({ children, fallback = <CardSkeletons /> }) {
  return (
    <Suspense fallback={fallback}>
      <LoadedCategories render={children} />
    </Suspense>
  );
}

async function LoadedCategories({ render }) {
  const categories = await getCategories();
  if (!categories) return <LoadError what="waste categories" />;
  if (categories.length === 0) {
    return <EmptyState title="No categories yet" text="Please check again soon." />;
  }
  return render(categories);
}

function CardSkeletons() {
  return (
    <div role="status" aria-label="Loading waste categories" className={cardGridClass}>
      {[1, 2, 3, 4, 5, 6].map((number) => (
        <div key={number} className="overflow-hidden rounded-2xl border bg-card">
          <Skeleton className="aspect-4/3 rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="mt-6 h-10 w-32" />
          </div>
        </div>
      ))}
    </div>
  );
}
