import { CategoryIcon } from "@/components/public/category-icon";
import { CategoryImage } from "@/components/public/category-image";

export const cardGridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

// The card of the services page. details: extra text under the description. children: the buttons.
export function CategoryCard({ category, title = category.name, details, children }) {
  // The outer article stays still while the card lifts, so the mouse never falls off its edge
  return (
    <article className="group h-full">
      <div className="flex h-full flex-col rounded-3xl bg-card p-3 transition-calm group-hover:bg-accent motion-safe:group-hover:-translate-y-1">
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-secondary">
          <CategoryImage
            category={category}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 grid size-12 place-items-center rounded-full bg-accent text-accent-foreground">
            <CategoryIcon name={category.name} className="size-6" />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-3 pt-5">
          <h3 className="text-2xl leading-tight font-extrabold wrap-anywhere">{title}</h3>
          <p className="mt-2 line-clamp-3">{category.description}</p>
          {details}
          <div className="mt-auto flex flex-wrap gap-2 pt-5">{children}</div>
        </div>
      </div>
    </article>
  );
}
