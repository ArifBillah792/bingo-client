import { UserCard } from "@/components/user-card";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Dashboard" };

export default async function CustomerDashboardPage() {
  // Checked again here, because a layout does not re-run on every navigation
  const user = await requireRole("customer");
  return <UserCard user={user} />;
}
