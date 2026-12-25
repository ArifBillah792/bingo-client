import Link from "next/link";
import { NextCard, NextLink, TaskLink } from "@/components/dashboard/next-card";

const listPath = "/operator/requests";
const maxPickups = 2; // more would push the summary cards too far down on a phone

// In the order of the work. The keys are the names in the API answer.
const tasks = [
  { key: "weights", label: ["pickup to weigh", "pickups to weigh"] },
  { key: "fees", label: ["fee to confirm", "fees to confirm"] },
  { key: "sorting", label: ["request to sort", "requests to sort"] },
  { key: "newRequests", label: ["request needs a date", "requests need a date"] },
];

function TodayPickups({ pickups }) {
  if (pickups.length === 0) return <p className="text-muted-foreground">No pickups today.</p>;

  const hiddenCount = pickups.length - maxPickups;
  return (
    <div>
      <h3 className="font-medium">Today&apos;s pickups</h3>
      <ul className="mt-1.5 space-y-1.5">
        {pickups.slice(0, maxPickups).map((request) => (
          <li key={request._id}>
            <NextLink href={`${listPath}/${request._id}`}>
              <span className="shrink-0 font-medium tabular-nums">{request.schedule.slot}</span>
              <span className="min-w-0 truncate">{request.pickup.areaName}</span>
              <span className="sr-only">, {request.requestNumber}</span>
            </NextLink>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <Link
          href={`${listPath}?status=SCHEDULED`}
          className="mt-1.5 inline-block font-medium text-primary hover:underline"
        >
          {hiddenCount} more today. See all scheduled pickups
        </Link>
      )}
    </div>
  );
}

// next: { todayPickups: [...], weights: { count, oldestId }, fees, sorting, newRequests }
export function OperatorNext({ next }) {
  const waiting = tasks.filter(({ key }) => next[key].count > 0);

  if (next.todayPickups.length === 0 && waiting.length === 0) {
    return (
      <NextCard>
        <p>No pickups today and nothing is waiting for you. Enjoy the calm!</p>
      </NextCard>
    );
  }

  return (
    <NextCard>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6">
        <TodayPickups pickups={next.todayPickups} />
        {waiting.length > 0 && (
          <div>
            <h3 className="font-medium">Waiting for you</h3>
            {/* Each link opens the request that waits longest */}
            <ul className="mt-1.5 grid grid-cols-2 gap-1.5">
              {waiting.map(({ key, label }) => (
                <li key={key} className="grid">
                  <TaskLink
                    href={`${listPath}/${next[key].oldestId}`}
                    count={next[key].count}
                    label={label}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </NextCard>
  );
}
