import { RequestList } from "@/components/requests/request-list";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Collection requests" };

export default async function AdminRequestsPage({ searchParams }) {
  await requireRole("admin");
  const urlQuery = await searchParams;
  // A new key starts the list again, so another link always shows its own filters
  return <RequestList key={JSON.stringify(urlQuery)} role="admin" urlQuery={urlQuery} />;
}
