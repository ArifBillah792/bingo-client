import { Badge } from "@/components/ui/badge";
import { paymentStatuses, requestStatuses } from "@/lib/request-status";

export function RequestStatusBadge({ status }) {
  const { label, color } = requestStatuses[status];
  return <Badge className={color}>{label}</Badge>;
}

export function PaymentStatusBadge({ status }) {
  const { label, color } = paymentStatuses[status];
  return <Badge className={color}>{label}</Badge>;
}
