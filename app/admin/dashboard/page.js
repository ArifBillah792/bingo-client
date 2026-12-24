import { UserCard } from "@/components/user-card";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Admin dashboard" };

export default async function AdminDashboardPage() {
  // Checked again here, because a layout does not re-run on every navigation
  const user = await requireRole("admin");
  return <UserCard user={user} />;
}
