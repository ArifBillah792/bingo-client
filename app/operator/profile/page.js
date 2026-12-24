import { ProfileForm } from "@/components/dashboard/profile-form";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Profile" };

export default async function OperatorProfilePage() {
  const user = await requireRole("operator");
  return <ProfileForm user={user} />;
}
