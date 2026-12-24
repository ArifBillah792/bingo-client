import { RequestList } from "@/components/requests/request-list";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Assigned requests" };

export default async function OperatorRequestsPage() {
  await requireRole("operator");
  return <RequestList role="operator" />;
}
