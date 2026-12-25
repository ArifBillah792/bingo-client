// The normal way of a request, in order
export const requestFlow = [
  "REQUESTED",
  "APPROVED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
];

const green = "bg-primary/10 text-primary";
const yellow = "bg-accent/40 text-accent-foreground";
const gray = "bg-secondary text-secondary-foreground";
const red = "bg-destructive/10 text-destructive";

export const requestStatuses = {
  REQUESTED: { label: "Requested", color: yellow, text: "The request was sent to our team" },
  APPROVED: { label: "Approved", color: green, text: "An operator was assigned" },
  SCHEDULED: { label: "Scheduled", color: green, text: "The pickup date is confirmed" },
  COLLECTED: { label: "Collected", color: green, text: "The waste was collected and weighed" },
  AWAITING_PAYMENT: { label: "Awaiting payment", color: yellow, text: "The final fee is ready" },
  PAID: { label: "Paid", color: green, text: "The payment was received" },
  COMPLETED: { label: "Completed", color: green, text: "The waste was sorted" },
  REJECTED: { label: "Rejected", color: red, text: "Our team could not accept it" },
  CANCELLED: { label: "Cancelled", color: gray, text: "No pickup will happen" },
};

export const paymentStatuses = {
  UNPAID: { label: "Unpaid", color: gray },
  PENDING: { label: "Pending", color: yellow },
  PAID: { label: "Paid", color: green },
  FAILED: { label: "Failed", color: red },
};

// One payment attempt. REVIEW: money was received, but an admin must check it.
export const transactionStatuses = {
  PENDING: paymentStatuses.PENDING,
  PAID: paymentStatuses.PAID,
  FAILED: paymentStatuses.FAILED,
  REVIEW: { label: "In review", color: yellow },
};

// How far one category of a paid request is sorted. NOTHING is only for the screen: 0 kg collected.
export const processingStatuses = {
  PENDING: { label: "Pending", color: yellow },
  PROCESSED: { label: "Processed", color: green },
  NOTHING: { label: "Nothing collected", color: gray },
};

// { PAID: { label: "Paid" } } becomes [["PAID", "Paid"]] for a select
export const toOptions = (statuses) =>
  Object.entries(statuses).map(([value, { label }]) => [value, label]);

// Until collection a request can be cancelled, rejected or given to another operator
export const isBeforeCollection = (status) =>
  ["REQUESTED", "APPROVED", "SCHEDULED"].includes(status);
