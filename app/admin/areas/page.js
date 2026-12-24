import { AreaManager } from "@/components/admin/area-manager";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Service areas" };

export default async function AdminAreasPage() {
  await requireRole("admin");
  return <AreaManager />;
}
