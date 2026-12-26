import { Skeleton } from "@/components/ui/skeleton";

// Shown at once after a click in the sidebar, while the server prepares the next page.
// The loading.js files of the three dashboards use it.
export function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="space-y-5">
      <Skeleton className="h-9 w-56 max-w-full" />
      <Skeleton className="h-11" />
      <Skeleton className="h-80 rounded-xl" />
    </div>
  );
}
