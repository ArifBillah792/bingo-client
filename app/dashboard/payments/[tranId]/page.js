import { notFound } from "next/navigation";
import { PaymentDetails } from "@/components/payments/payment-details";
import { isTranId } from "@/lib/ids";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Payment details" };

export default async function PaymentPage({ params }) {
  await requireRole("customer");
  const { tranId } = await params;
  if (!isTranId(tranId)) notFound();
  return <PaymentDetails tranId={tranId} />;
}
