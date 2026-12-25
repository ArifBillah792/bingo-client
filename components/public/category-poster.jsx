"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { CategoryIcon } from "@/components/public/category-icon";
import { CategoryImage } from "@/components/public/category-image";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export const posterGridClass = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6";
export const posterClass = "h-104 rounded-3xl lg:h-112";

const posterTones = ["tone-green", "tone-yellow", "tone-leaf", "tone-forest"];

// A photo with a big name. The panel below the name slides up with the mouse, a tap or Enter.
// index: the place in the list, for the shade. badge: text that is always on the photo.
// children: what is in the panel.
// The panel is 15rem high. At rest it is moved down, and only its top edge (0.75rem) shows.
export function CategoryPoster({ category, index, badge, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article
      data-open={isOpen || undefined}
      // A mouse closes the card by leaving it, a finger by tapping again
      onPointerLeave={(event) => event.pointerType === "mouse" && setIsOpen(false)}
      className={cn("group relative isolate overflow-hidden bg-foreground", posterClass, posterTones[index % posterTones.length])}
    >
      <CategoryImage
        category={category}
        sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-108 motion-safe:group-data-open:scale-108"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/85 to-transparent to-55%" />

      {/* Covers the photo, so a tap anywhere on it opens the panel. It comes before the panel,
          so the Tab key goes from here to "Learn more". */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={`Show details of ${category.name}`}
        onClick={() => setIsOpen(!isOpen)}
        className="absolute inset-x-0 top-0 bottom-60 z-10 rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-accent focus-visible:ring-inset group-not-data-open:bottom-0 pointer-fine:pointer-events-none"
      >
        <span className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-tone text-tone-foreground transition-transform duration-300 group-hover:rotate-45 group-data-open:rotate-45">
          <Plus className="size-5" />
        </span>
      </button>

      {badge && (
        <p className="absolute top-4 left-4 flex h-11 items-center rounded-full bg-card px-4 font-bold">{badge}</p>
      )}

      <div className="absolute inset-x-0 bottom-0 translate-y-57 text-white transition duration-300 ease-out group-hover:translate-y-0 group-hover:text-tone-foreground group-data-open:translate-y-0 group-data-open:text-tone-foreground motion-reduce:transition-none">
        <div className="absolute inset-0 rounded-t-3xl bg-tone opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-data-open:opacity-100" />
        <h3 className="relative flex items-center gap-3 px-5 pt-5 pb-4 text-3xl leading-none font-extrabold tracking-tight lg:text-4xl">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tone text-tone-foreground">
            <CategoryIcon name={category.name} className="size-5" />
          </span>
          <span className="min-w-0 wrap-anywhere">{category.name}</span>
        </h3>
        <div className="relative h-60 bg-tone px-5 pt-3">
          {/* Hidden things cannot get the keyboard focus */}
          <div className="invisible flex h-full flex-col pb-5 transition-[visibility] duration-300 group-hover:visible group-data-open:visible">
            {children}
          </div>
        </div>
      </div>
    </article>
  );
}

export function PosterSkeletons() {
  return (
    <div role="status" aria-label="Loading waste categories" className={posterGridClass}>
      {[1, 2, 3, 4, 5, 6].map((number) => (
        <Skeleton key={number} className={posterClass} />
      ))}
    </div>
  );
}
