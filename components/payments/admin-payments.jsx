"use client";

import { useEffect, useState } from "react";
import { Section } from "@/components/requests/request-details";
import { TransactionStatusBadge } from "@/components/requests/status-badges";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { formatDateTime, formatPrice } from "@/lib/format";

function Payment({ payment }) {
  const reason = payment.adminNote || payment.failureReason;
  return (
    <li className="space-y-1 py-3 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium wrap-anywhere">{payment.tranId}</p>
        <TransactionStatusBadge status={payment.status} />
      </div>
      <p className="tabular-nums">
        {formatPrice(payment.amount)}
        {payment.method && `, ${payment.method}`}
      </p>
      <p className="text-muted-foreground">{formatDateTime(payment.paidAt ?? payment.createdAt)}</p>
      {reason && (
        <p className={payment.adminNote ? "font-medium text-destructive" : "text-muted-foreground"}>
          {reason}
        </p>
      )}
    </li>
  );
}

// On the admin request page: every payment the customer tried for this request
export function AdminPayments({ requestId }) {
  const [payments, setPayments] = useState(null); // null until the first answer
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let ignore = false; // true when the page was closed before the answer came

    apiFetch(`/admin/requests/${requestId}/payments`)
      .then(({ data }) => {
        if (ignore) return;
        setPayments(data);
        setError(null);
      })
      .catch((error) => {
        if (!ignore) setError(error.message);
      });

    return () => {
      ignore = true;
    };
  }, [requestId, reloadCount]);

  return (
    <Section title="Payments">
      {error ? (
        <div role="alert" className="space-y-3 text-sm">
          <p className="text-destructive">{error}</p>
          <Button variant="outline" onClick={() => setReloadCount((count) => count + 1)}>
            Try again
          </Button>
        </div>
      ) : payments === null ? (
        <Skeleton role="status" aria-label="Loading" className="h-16" />
      ) : payments.length === 0 ? (
        <p className="text-sm text-muted-foreground">The customer has not started a payment yet.</p>
      ) : (
        <ul className="divide-y text-sm">
          {payments.map((payment) => (
            <Payment key={payment._id} payment={payment} />
          ))}
        </ul>
      )}
    </Section>
  );
}
