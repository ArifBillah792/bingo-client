import { NextCard, TaskLink } from "@/components/dashboard/next-card";

// The links open the request list with the filter already chosen
const tasks = [
  {
    key: "waitingForApproval",
    href: "/admin/requests?status=REQUESTED",
    label: ["request waiting for approval", "requests waiting for approval"],
  },
  {
    key: "paymentsInReview",
    href: "/admin/requests?paymentStatus=REVIEW",
    label: ["request with a payment under review", "requests with a payment under review"],
  },
];

// next: { waitingForApproval: 2, paymentsInReview: 0 }
export function AdminNext({ next }) {
  const waiting = tasks.filter(({ key }) => next[key] > 0);

  return (
    <NextCard>
      {waiting.length === 0 ? (
        <p>All caught up. No request or payment is waiting for you. Well done!</p>
      ) : (
        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-3">
          {waiting.map(({ key, href, label }) => (
            <li key={key} className="grid">
              <TaskLink href={href} count={next[key]} label={label} />
            </li>
          ))}
        </ul>
      )}
    </NextCard>
  );
}
