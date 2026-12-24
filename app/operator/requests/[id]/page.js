import { OperatorRequest } from "@/components/requests/operator-request";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Request details" };

export default async function OperatorRequestPage({ params }) {
  await requireRole("operator");
  const { id } = await params;
  return <OperatorRequest id={id} />;
}
