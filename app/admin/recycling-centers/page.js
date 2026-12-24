import { RecyclingCenterManager } from "@/components/admin/recycling-center-manager";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Recycling centers" };

export default async function AdminRecyclingCentersPage() {
  await requireRole("admin");
  return <RecyclingCenterManager />;
}
