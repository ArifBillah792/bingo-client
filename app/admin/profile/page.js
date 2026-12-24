import { ProfileCard } from "@/components/dashboard/profile-card";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Profile" };

export default async function AdminProfilePage() {
  const user = await requireRole("admin");
  return <ProfileCard user={user} />;
}
