import { MapPin } from "lucide-react";
import { EmptyState, LoadError } from "@/components/public/load-states";
import { Skeleton } from "@/components/ui/skeleton";
import { getAreas } from "@/lib/public-api";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const gridClass = "grid gap-4 sm:grid-cols-2 lg:grid-cols-4";

export async function ServiceAreas() {
  const areas = await getAreas();
  if (!areas) return <LoadError what="service areas" />;
  if (areas.length === 0) {
    return <EmptyState title="No service areas yet" text="Please check again soon." />;
  }

  return (
    <ul className={gridClass}>
      {areas.map((area, index) => (
        <li
          key={area._id}
          className={cn(
            "group rounded-2xl border bg-card p-5 transition-calm hover:border-tone hover:bg-tone hover:text-tone-foreground",
            tones[index % tones.length] // neighbours never share a color
          )}
        >
          <span className="grid size-11 place-items-center rounded-full bg-tone text-tone-foreground transition-calm group-hover:bg-card group-hover:text-card-foreground">
            <MapPin className="size-5" />
          </span>
          <h3 className="mt-4 text-xl font-bold wrap-anywhere">{area.name}</h3>
          <p className="text-sm font-medium text-primary transition-calm group-hover:text-tone-foreground">{area.city}</p>
          <p className="mt-2 text-muted-foreground transition-calm wrap-anywhere group-hover:text-tone-foreground">{area.description}</p>
        </li>
      ))}
    </ul>
  );
}

export function ServiceAreasSkeleton() {
  return (
    <div role="status" aria-label="Loading service areas" className={gridClass}>
      {[1, 2, 3, 4].map((number) => (
        <Skeleton key={number} className="h-48 rounded-2xl" />
      ))}
    </div>
  );
}
