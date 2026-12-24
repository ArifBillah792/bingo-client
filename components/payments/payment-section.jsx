import Link from "next/link";
import { PayButton } from "@/components/payments/pay-button";
import { Section } from "@/components/requests/request-details";
import { formatPrice } from "@/lib/format";

const texts = {
  UNPAID: "The final fee is ready. You can pay with a card, mobile banking or internet banking.",
  PENDING: "You started a payment, but we have no result yet. If you did not finish it, pay again.",
  FAILED: "Your last payment was not completed. You can try again.",
};

// On the customer's request page, only while the request waits for the payment
export function PaymentSection({ request }) {
  return (
    <Section title="Payment">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1 basis-60">
          <p className="font-heading text-2xl font-bold tabular-nums">
            {formatPrice(request.finalFee)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{texts[request.paymentStatus]}</p>
          <Link href="/dashboard/payments" className="mt-1 inline-block text-sm text-primary hover:underline">
            See your payments
          </Link>
        </div>
        <PayButton
          requestId={request._id}
          label={request.paymentStatus === "UNPAID" ? "Pay now" : "Pay again"}
        />
      </div>
    </Section>
  );
}
