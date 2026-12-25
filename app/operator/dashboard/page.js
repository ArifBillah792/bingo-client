import { OperatorDashboard } from "@/components/dashboard/operator-dashboard";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Operator dashboard" };

export default async function OperatorDashboardPage() {
  // Checked again here, because a layout does not re-run on every navigation
  const user = await requireRole("operator");
  return <OperatorDashboard name={user.name} />;
}
