import { RequestList } from "@/components/requests/request-list";
import { requireRole } from "@/lib/session";

export const metadata = { title: "My requests" };

export default async function CustomerRequestsPage() {
  await requireRole("customer");
  return <RequestList role="customer" />;
}
