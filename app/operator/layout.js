import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/session";

export default async function OperatorLayout({ children }) {
  const user = await requireRole("operator");
  return <DashboardShell user={user}>{children}</DashboardShell>;
}
