import { OperatorManager } from "@/components/admin/operator-manager";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Operators" };

export default async function AdminOperatorsPage() {
  await requireRole("admin");
  return <OperatorManager />;
}
