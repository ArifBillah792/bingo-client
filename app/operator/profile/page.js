import { ProfileCard } from "@/components/dashboard/profile-card";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Profile" };

export default async function OperatorProfilePage() {
  const user = await requireRole("operator");
  return <ProfileCard user={user} />;
}
