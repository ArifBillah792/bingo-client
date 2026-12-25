import { CategoryImage } from "@/components/public/category-image";
import { getCategoryLook } from "@/lib/tones";
import { cn } from "@/lib/utils";

export const cardGridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

// One card style for the home, services and categories pages.
// details: extra text under the description. children: the buttons at the bottom.
// colorful: shows the color and icon of the category.
export function CategoryCard({ category, title = category.name, details, colorful, children }) {
  const { tone, icon: Icon } = getCategoryLook(category);

  // The outer article stays still while the card lifts, so the mouse never falls off its edge
  return (
    <article className={cn("group h-full", colorful && tone)}>
      <div
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-2xl border bg-card",
          colorful && "transition-calm group-hover:border-tone motion-safe:group-hover:-translate-y-1"
        )}
      >
        <div className="relative aspect-4/3 overflow-hidden bg-secondary">
          <CategoryImage
            category={category}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className={cn(
              "object-cover transition-transform duration-500 motion-safe:group-hover:scale-105",
              colorful && "duration-200"
            )}
          />
        </div>
        <div
          className={cn(
            "flex flex-1 flex-col p-5",
            colorful && "border-t-3 border-tone transition-calm group-hover:bg-tone-soft"
          )}
        >
          <div className="flex items-center gap-3">
            {colorful && (
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-tone text-tone-foreground">
                <Icon className="size-4.5" aria-hidden="true" />
              </span>
            )}
            <h3 className="min-w-0 text-xl font-bold wrap-anywhere">{title}</h3>
          </div>
          <p className="mt-2 line-clamp-3 text-muted-foreground">{category.description}</p>
          {details}
          <div className="mt-auto flex flex-wrap gap-2 pt-5">{children}</div>
        </div>
      </div>
    </article>
  );
}
