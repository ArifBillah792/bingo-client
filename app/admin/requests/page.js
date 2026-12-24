import { RequestList } from "@/components/requests/request-list";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Collection requests" };

export default async function AdminRequestsPage() {
  await requireRole("admin");
  return <RequestList role="admin" />;
}
