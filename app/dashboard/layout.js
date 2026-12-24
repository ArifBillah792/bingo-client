import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/session";

export default async function CustomerLayout({ children }) {
  const user = await requireRole("customer");
  return <DashboardShell user={user}>{children}</DashboardShell>;
}
