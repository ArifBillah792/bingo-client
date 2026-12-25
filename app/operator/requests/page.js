import { RequestList } from "@/components/requests/request-list";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Assigned requests" };

export default async function OperatorRequestsPage({ searchParams }) {
  await requireRole("operator");
  const urlQuery = await searchParams;
  // A new key starts the list again, so another link always shows its own filters
  return <RequestList key={JSON.stringify(urlQuery)} role="operator" urlQuery={urlQuery} />;
}
