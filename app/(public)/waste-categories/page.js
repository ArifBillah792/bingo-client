import { CategoryBrowser } from "@/components/public/category-browser";
import { CategoryGrid } from "@/components/public/category-grid";
import { PageHeader } from "@/components/public/page-header";
import { Section } from "@/components/public/section";

export const metadata = {
  title: "Waste categories",
  description: "Every kind of waste BinGo collects, with accepted items and the price per kilogram.",
};

export default function WasteCategoriesPage() {
  return (
    <>
      <PageHeader title="Know what goes where" text="Every kind of waste we collect, with the items we accept and the price per kilogram." />
      <Section>
        <h2 className="sr-only">Waste categories</h2>
        <CategoryGrid>{(categories) => <CategoryBrowser categories={categories} />}</CategoryGrid>
      </Section>
    </>
  );
}
