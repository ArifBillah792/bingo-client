import { CustomerRequest } from "@/components/requests/customer-request";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Request details" };

export default async function CustomerRequestPage({ params }) {
  await requireRole("customer");
  const { id } = await params;
  return <CustomerRequest id={id} />;
}
