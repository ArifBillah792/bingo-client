"use client";

import { useSearchParams } from "next/navigation";
import { CategoryCard, cardGridClass } from "@/components/public/category-card";
import { CategoryImage } from "@/components/public/category-image";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatPrice } from "@/lib/format";

// The open category is saved in the URL: /waste-categories?category=<id>.
// So "Learn more" links can open it, and the back button closes it.
export function CategoryBrowser({ categories }) {
  const openId = useSearchParams().get("category");

  // These change the URL without loading the page again
  const open = (id) => window.history.pushState(null, "", `?category=${id}`);
  const close = () => window.history.replaceState(null, "", window.location.pathname);

  return (
    <div className={cardGridClass}>
      {categories.map((category) => (
        <div key={category._id}>
          <CategoryCard
            category={category}
            details={
              <>
                <h4 className="mt-4 font-medium">We accept</h4>
                <p className="line-clamp-2 text-muted-foreground first-letter:uppercase">
                  {category.acceptedExamples.join(", ")}
                </p>
                <PriceTag price={category.pricePerKg} className="mt-4" />
              </>
            }
          >
            <RequestPickupButton />
            <Button
              variant="outline"
              size="lg"
              aria-label={`Details of ${category.name}`}
              onClick={() => open(category._id)}
            >
              Details
            </Button>
          </CategoryCard>

          <Dialog open={openId === category._id} onOpenChange={(isOpen) => !isOpen && close()}>
            <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto p-0 sm:max-w-lg">
              <div className="relative aspect-video overflow-hidden rounded-t-xl bg-secondary">
                <CategoryImage
                  category={category}
                  sizes="(min-width: 640px) 512px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 text-base sm:p-6">
                <DialogTitle className="text-2xl font-bold wrap-anywhere">{category.name}</DialogTitle>
                <DialogDescription className="mt-2 text-base wrap-anywhere">
                  {category.description}
                </DialogDescription>
                <h3 className="mt-5 font-bold">What we accept</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {category.acceptedExamples.map((example) => (
                    <li key={example} className="rounded-full bg-secondary px-3 py-1 text-sm wrap-anywhere first-letter:uppercase">
                      {example}
                    </li>
                  ))}
                </ul>
                <PriceTag price={category.pricePerKg} className="mt-5" />
                <p className="mt-1 text-sm text-muted-foreground">
                  The final fee uses the weight we record at collection.
                </p>
                <RequestPickupButton className="mt-6 w-full" />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      ))}
    </div>
  );
}

function PriceTag({ price, className }) {
  return (
    <p className={className}>
      <span className="font-heading text-2xl font-bold text-primary">{formatPrice(price)}</span>{" "}
      <span className="text-muted-foreground">per kg</span>
    </p>
  );
}
