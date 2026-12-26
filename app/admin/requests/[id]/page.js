import { notFound } from "next/navigation";
import { AdminRequest } from "@/components/requests/admin-request";
import { isObjectId } from "@/lib/ids";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Request details" };

export default async function AdminRequestPage({ params }) {
  await requireRole("admin");
  const { id } = await params;
  if (!isObjectId(id)) notFound();
  return <AdminRequest id={id} />;
}
