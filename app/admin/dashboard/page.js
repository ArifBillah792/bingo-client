import { AdminDashboard } from "@/components/dashboard/admin-dashboard";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Admin dashboard" };

export default async function AdminDashboardPage() {
  // Checked again here, because a layout does not re-run on every navigation
  await requireRole("admin");
  return <AdminDashboard />;
}
