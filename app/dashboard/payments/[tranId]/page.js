import { PaymentDetails } from "@/components/payments/payment-details";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Payment details" };

export default async function PaymentPage({ params }) {
  await requireRole("customer");
  const { tranId } = await params;
  return <PaymentDetails tranId={tranId} />;
}
