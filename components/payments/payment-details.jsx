"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CircleCheck, CircleX, Clock } from "lucide-react";
import { FormMessage } from "@/components/auth/form-message";
import { LinkButton } from "@/components/link-button";
import { PayButton } from "@/components/payments/pay-button";
import { RequestLoadState, Rows, Section } from "@/components/requests/request-details";
import { TransactionStatusBadge } from "@/components/requests/status-badges";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { formatDateTime, formatPrice } from "@/lib/format";
import { useRequest } from "@/lib/use-request";
import { cn } from "@/lib/utils";

const listPath = "/dashboard/payments";

// The big message at the top. The status comes from our server, never from the address bar.
function getResult({ status, isCancelled, failureReason }) {
  if (status === "PAID") {
    return {
      icon: CircleCheck,
      color: "text-primary",
      title: "Payment received",
      text: "Thank you. Our operator sorts your waste next.",
    };
  }
  if (status === "PENDING") {
    return {
      icon: Clock,
      color: "text-foreground",
      title: "Waiting for the result",
      text: "The payment gateway has not confirmed this payment yet. If you have paid, check again in a moment.",
    };
  }
  if (status === "REVIEW") {
    return {
      icon: Clock,
      color: "text-foreground",
      title: "Our team is checking this payment",
      text: "The gateway received your money, but we could not match it to the fee. Please contact us with the transaction ID before you pay again.",
    };
  }
  return {
    icon: CircleX,
    color: "text-destructive",
    title: isCancelled ? "Payment cancelled" : "Payment failed",
    text: isCancelled ? "You cancelled this payment, so the fee is not paid." : failureReason,
  };
}

// SSLCommerz sends the customer back to this page. It is also "View" in the payment list.
export function PaymentDetails({ tranId }) {
  const { request: payment, setRequest: setPayment, error, reload } = useRequest(`/payments/${tranId}`);

  if (!payment) {
    return (
      <RequestLoadState error={error} onRetry={reload} listPath={listPath} backLabel="Back to payments" />
    );
  }
  return <PaymentResult payment={payment} setPayment={setPayment} />;
}

function PaymentResult({ payment, setPayment }) {
  // Its request may have been paid with a newer payment. Then there is nothing to retry.
  const { request } = useRequest(`/requests/${payment.requestId}`);
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState(null);

  const { icon: Icon, color, title, text } = getResult(payment);
  const canRetry = payment.status === "FAILED" && request?.status === "AWAITING_PAYMENT";

  async function checkAgain() {
    setMessage(null);
    setChecking(true);
    try {
      const { data } = await apiFetch(`/payments/${payment.tranId}/check`, { method: "POST" });
      setPayment(data);
      if (data.status === "PENDING") {
        setMessage({ type: "error", text: "There is no result yet. Try again in a moment." });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-5">
      <Link href={listPath} className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
        <ArrowLeft className="size-4" /> All payments
      </Link>

      <div role="status" className="flex flex-col items-center rounded-xl border bg-card px-6 py-8 text-center">
        <Icon aria-hidden="true" className={cn("size-14", color)} />
        <h1 className="mt-4 text-2xl font-bold">{title}</h1>
        <p className="mt-2 max-w-md wrap-anywhere text-muted-foreground">{text}</p>
      </div>

      <FormMessage message={message} />

      <div className="flex flex-wrap items-start justify-center gap-3">
        {payment.status === "PENDING" && (
          <Button size="lg" onClick={checkAgain} disabled={checking}>
            {checking ? "Checking..." : "Check again"}
          </Button>
        )}
        {canRetry && <PayButton requestId={payment.requestId} label="Try again" />}
        <LinkButton href={`/dashboard/requests/${payment.requestId}`} variant="outline" size="lg">
          View request
        </LinkButton>
      </div>

      <Section title="Payment details">
        <Rows
          rows={[
            ["Request number", payment.requestNumber],
            ["Transaction ID", payment.tranId],
            ["Amount", formatPrice(payment.amount)],
            ["Method", payment.method ?? "None"],
            [
              payment.paidAt ? "Paid on" : "Started on",
              formatDateTime(payment.paidAt ?? payment.createdAt),
            ],
            ["Status", <TransactionStatusBadge key="status" status={payment.status} />],
          ]}
        />
      </Section>
    </div>
  );
}
