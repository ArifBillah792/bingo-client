import { AreaMap } from "@/components/home/area-map";
import { EmptyState, LoadError } from "@/components/public/load-states";
import { Skeleton } from "@/components/ui/skeleton";
import { getAreas } from "@/lib/public-api";

export async function ServiceAreas() {
  const areas = await getAreas();
  if (!areas) return <LoadError what="service areas" />;
  if (areas.length === 0) {
    return <EmptyState title="No service areas yet" text="Please check again soon." />;
  }
  return <AreaMap areas={areas} />;
}

export function ServiceAreasSkeleton() {
  return (
    <div role="status" aria-label="Loading service areas">
      <Skeleton className="h-136 rounded-3xl" />
    </div>
  );
}
