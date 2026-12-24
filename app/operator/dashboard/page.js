import { UserCard } from "@/components/user-card";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Operator dashboard" };

export default async function OperatorDashboardPage() {
  // Checked again here, because a layout does not re-run on every navigation
  const user = await requireRole("operator");
  return <UserCard user={user} />;
}
