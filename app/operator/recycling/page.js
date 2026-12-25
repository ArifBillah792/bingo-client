import { RequestList } from "@/components/requests/request-list";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Recycling" };

export default async function OperatorRecyclingPage() {
  await requireRole("operator");
  return <RequestList role="recycling" />;
}
