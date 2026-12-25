import { CustomerDashboard } from "@/components/dashboard/customer-dashboard";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Dashboard" };

export default async function CustomerDashboardPage() {
  // Checked again here, because a layout does not re-run on every navigation
  const user = await requireRole("customer");
  return <CustomerDashboard name={user.name} />;
}
