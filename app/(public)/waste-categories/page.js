import { CategoryBrowser } from "@/components/public/category-browser";
import { Band } from "@/components/public/band";
import { CategoryGrid } from "@/components/public/category-grid";
import { PosterSkeletons } from "@/components/public/category-poster";
import { PageHeader } from "@/components/public/page-header";

export const metadata = {
  title: "Waste categories",
  description: "Every kind of waste BinGo collects, with accepted items and the price per kilogram.",
};

export default function WasteCategoriesPage() {
  return (
    <>
      <PageHeader title="Know what goes where" text="Every kind of waste we collect, with the items we accept and the price per kilogram." />
      <Band color="cream" className="pb-20 lg:pb-28">
        <h2 className="sr-only">Waste categories</h2>
        <CategoryGrid fallback={<PosterSkeletons />}>
          {(categories) => <CategoryBrowser categories={categories} />}
        </CategoryGrid>
      </Band>
    </>
  );
}
