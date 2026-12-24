import { Building2, House, Recycle, Scale } from "lucide-react";
import { CategoryCard, cardGridClass } from "@/components/public/category-card";
import { CategoryGrid } from "@/components/public/category-grid";
import { PageHeader } from "@/components/public/page-header";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { Section, SectionHeading } from "@/components/public/section";
import { formatPrice } from "@/lib/format";

export const metadata = {
  title: "Services",
  description: "Waste pickup for homes and businesses, weighing, sorting and recycling.",
};

const services = [
  { icon: House, title: "Home pickup", text: "Choose a day and a time slot. An operator comes to your address." },
  { icon: Building2, title: "Business pickup", text: "For shops, offices and restaurants, with several kinds of waste in one request." },
  { icon: Scale, title: "Weighing", text: "The operator records the weight of each category, and your fee is based on it." },
  { icon: Recycle, title: "Sorting and recycling", text: "We separate what can be recycled and send it to a recycling center." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="From your door to the recycling center" text="One request covers the pickup, the weighing, the sorting and the recycling." />

      <Section>
        <SectionHeading title="What we do" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border bg-card p-5">
              <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-secondary">
        <SectionHeading title="Collection services" text="Add one or more of these to the same pickup." />
        <CategoryGrid>
          {(categories) => (
            <div className={cardGridClass}>
              {categories.map((category) => (
                <CategoryCard
                  key={category._id}
                  category={category}
                  title={`${category.name} collection`}
                  details={<p className="mt-3 font-medium text-primary">{formatPrice(category.pricePerKg)} per kg</p>}
                >
                  <RequestPickupButton />
                </CategoryCard>
              ))}
            </div>
          )}
        </CategoryGrid>
      </Section>
    </>
  );
}
