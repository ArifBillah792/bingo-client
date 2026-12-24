import { EmptyState, LoadError } from "@/components/public/load-states";
import { RequestForm } from "@/components/requests/request-form";
import { getAreas, getCategories } from "@/lib/public-api";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Request pickup" };

export default async function RequestPickupPage() {
  const user = await requireRole("customer");
  const [categories, areas] = await Promise.all([getCategories(), getAreas()]);

  // null means that the API failed
  if (!categories || !areas) return <LoadError what="pickup form" />;
  if (categories.length === 0 || areas.length === 0) {
    return (
      <EmptyState
        title="Pickups are not open yet"
        text="We are still preparing our service. Please come back soon."
      />
    );
  }
  return <RequestForm categories={categories} areas={areas} needsPhone={!user.phone} />;
}
