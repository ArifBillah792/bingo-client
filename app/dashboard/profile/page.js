import { ProfileForm } from "@/components/dashboard/profile-form";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Profile" };

export default async function CustomerProfilePage() {
  const user = await requireRole("customer");
  return <ProfileForm user={user} />;
}
