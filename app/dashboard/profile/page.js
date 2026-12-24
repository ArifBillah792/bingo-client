import { ProfileCard } from "@/components/dashboard/profile-card";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Profile" };

export default async function CustomerProfilePage() {
  const user = await requireRole("customer");
  return <ProfileCard user={user} />;
}
