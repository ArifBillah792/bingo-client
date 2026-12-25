import { Building2, House, Recycle, Scale } from "lucide-react";
import { Band } from "@/components/public/band";
import { CategoryCard, cardGridClass } from "@/components/public/category-card";
import { CategoryGrid } from "@/components/public/category-grid";
import { ColorCard } from "@/components/public/color-card";
import { PageHeader } from "@/components/public/page-header";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { SectionHeading } from "@/components/public/section";
import { formatPrice } from "@/lib/format";
import { tones } from "@/lib/tones";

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

      <Band color="paper">
        <SectionHeading title="What we do" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ColorCard key={service.title} tone={tones[index]} {...service} />
          ))}
        </ul>
      </Band>

      <Band color="mint" edge="wave" className="pb-20 lg:pb-28">
        <SectionHeading title="Collection services" text="Add one or more of these to the same pickup." />
        <CategoryGrid>
          {(categories) => (
            <div className={cardGridClass}>
              {categories.map((category) => (
                <CategoryCard
                  key={category._id}
                  category={category}
                  title={`${category.name} collection`}
                  details={<p className="mt-3 font-heading text-xl font-bold">{formatPrice(category.pricePerKg)} per kg</p>}
                >
                  <RequestPickupButton />
                </CategoryCard>
              ))}
            </div>
          )}
        </CategoryGrid>
      </Band>
    </>
  );
}
