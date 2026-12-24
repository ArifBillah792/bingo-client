import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice } from "@/lib/format";
import { getCategories } from "@/lib/public-api";

// Example weights in kg. The names and prices are the real ones from the database.
const exampleWeights = [
  { estimated: 3, actual: 2.5 },
  { estimated: 5, actual: 6 },
];

export async function ExampleReceipt() {
  const categories = await getCategories();
  // Only an extra, so it is left out when there is nothing to show
  if (!categories?.length) return null;

  const rows = categories.slice(0, 2).map((category, index) => ({
    name: category.name,
    price: category.pricePerKg,
    ...exampleWeights[index],
  }));
  const total = (field) => rows.reduce((sum, row) => sum + row[field] * row.price, 0);

  return (
    <figure className="rounded-2xl border bg-card p-5 sm:p-8">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-heading text-xl font-bold">How a fee is worked out</span>
        <span className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
          Example
        </span>
      </figcaption>

      <dl className="mt-6 divide-y divide-dashed border-y border-dashed">
        {rows.map((row) => (
          <div key={row.name} className="flex items-start justify-between gap-4 py-4">
            <dt className="min-w-0">
              <span className="font-medium wrap-anywhere">{row.name}</span>
              <span className="block text-sm text-muted-foreground">
                You guessed {row.estimated} kg. We weighed {row.actual} kg.
              </span>
            </dt>
            <dd className="shrink-0 text-right tabular-nums">
              {formatPrice(row.actual * row.price)}
              <span className="block text-sm text-muted-foreground">
                {row.actual} × {formatPrice(row.price)}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      <dl className="mt-4 space-y-1 tabular-nums">
        <div className="flex justify-between text-muted-foreground">
          <dt>Estimated fee</dt>
          <dd>{formatPrice(total("estimated"))}</dd>
        </div>
        <div className="flex justify-between font-heading text-xl font-bold">
          <dt>Final fee</dt>
          <dd>{formatPrice(total("actual"))}</dd>
        </div>
      </dl>
    </figure>
  );
}

export function ReceiptSkeleton() {
  return <Skeleton className="h-96 rounded-2xl" />;
}
