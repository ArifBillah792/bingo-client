import { notFound } from "next/navigation";
import { OperatorRequest } from "@/components/requests/operator-request";
import { isObjectId } from "@/lib/ids";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Request details" };

export default async function OperatorRequestPage({ params }) {
  await requireRole("operator");
  const { id } = await params;
  if (!isObjectId(id)) notFound();
  return <OperatorRequest id={id} />;
}
