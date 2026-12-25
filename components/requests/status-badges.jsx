import { Badge } from "@/components/ui/badge";
import {
  paymentStatuses,
  processingStatuses,
  requestStatuses,
  transactionStatuses,
} from "@/lib/request-status";

export function RequestStatusBadge({ status }) {
  const { label, color } = requestStatuses[status];
  return <Badge className={color}>{label}</Badge>;
}

export function TransactionStatusBadge({ status }) {
  const { label, color } = transactionStatuses[status];
  return <Badge className={color}>{label}</Badge>;
}

export function ProcessingStatusBadge({ status }) {
  const { label, color } = processingStatuses[status];
  return <Badge className={color}>{label}</Badge>;
}

export function PaymentStatusBadge({ status }) {
  const { label, color } = paymentStatuses[status];
  return <Badge className={color}>{label}</Badge>;
}
