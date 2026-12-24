import { PaymentList } from "@/components/payments/payment-list";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Payments" };

export default async function PaymentsPage() {
  await requireRole("customer");
  return <PaymentList />;
}
