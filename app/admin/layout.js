import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/session";

export default async function AdminLayout({ children }) {
  const user = await requireRole("admin");
  return <DashboardShell user={user}>{children}</DashboardShell>;
}
