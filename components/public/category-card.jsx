import { CategoryImage } from "@/components/public/category-image";

export const cardGridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

// One card style for the home, services and categories pages.
// details: extra text under the description. children: the buttons at the bottom.
export function CategoryCard({ category, title = category.name, details, children }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card">
      <div className="relative aspect-4/3 overflow-hidden bg-secondary">
        <CategoryImage
          category={category}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold wrap-anywhere">{title}</h3>
        <p className="mt-2 line-clamp-3 text-muted-foreground">{category.description}</p>
        {details}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">{children}</div>
      </div>
    </article>
  );
}
