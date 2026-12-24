import { AdminRequest } from "@/components/requests/admin-request";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Request details" };

export default async function AdminRequestPage({ params }) {
  await requireRole("admin");
  const { id } = await params;
  return <AdminRequest id={id} />;
}
