import { notFound } from "next/navigation";
import { CustomerRequest } from "@/components/requests/customer-request";
import { isObjectId } from "@/lib/ids";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Request details" };

export default async function CustomerRequestPage({ params }) {
  await requireRole("customer");
  const { id } = await params;
  if (!isObjectId(id)) notFound();
  return <CustomerRequest id={id} />;
}
