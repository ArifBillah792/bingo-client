"use client";

import Link from "next/link";
import { CalendarClock, CircleCheck, ClipboardList, Hourglass, Wallet, Weight } from "lucide-react";
import { StatusCard } from "@/components/dashboard/chart-cards";
import { CustomerNext } from "@/components/dashboard/customer-next";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { StatCards } from "@/components/dashboard/stat-cards";
import { LinkButton } from "@/components/link-button";
import { RequestStatusBadge } from "@/components/requests/status-badges";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatPrice, formatWeight } from "@/lib/format";
import { requestPickupPath } from "@/lib/roles";

const getCards = (cards) => [
  { label: "Total requests", value: cards.totalRequests, icon: ClipboardList },
  { label: "Pending requests", value: cards.pendingRequests, note: "Waiting for approval", icon: Hourglass },
  { label: "Scheduled pickups", value: cards.scheduledPickups, note: "Date is confirmed", icon: CalendarClock },
  { label: "Completed collections", value: cards.completedRequests, note: "Collected, paid and sorted", icon: CircleCheck },
  { label: "Total waste collected", value: formatWeight(cards.collectedWeight), note: "Weighed at pickup", icon: Weight },
  { label: "Total amount paid", value: formatPrice(cards.paidAmount), note: "Verified payments", icon: Wallet },
];

function RecentRequests({ requests }) {
  return (
    <Card className="hover-calm">
      <CardHeader className="flex items-center justify-between gap-3">
        <CardTitle>
          <h2>Recent requests</h2>
        </CardTitle>
        {requests.length > 0 && (
          <Link href="/dashboard/requests" className="font-medium text-primary hover:underline">
            View all
          </Link>
        )}
      </CardHeader>
      <CardContent>
        {requests.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">
            No requests yet. Request your first pickup.
          </p>
        ) : (
          <ul className="-my-3 divide-y">
            {requests.map((request) => (
              <li
                key={request._id}
                className="-mx-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-2 py-3 transition-calm hover:bg-primary/5"
              >
                <div className="min-w-0">
                  <Link
                    href={`/dashboard/requests/${request._id}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {request.requestNumber}
                  </Link>
                  <p className="wrap-anywhere">
                    {request.items.map((item) => item.categoryName).join(", ")}
                  </p>
                  <p className="text-muted-foreground">{formatDate(request.createdAt)}</p>
                </div>
                <RequestStatusBadge status={request.status} />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

export function CustomerDashboard({ name }) {
  return (
    <DashboardPage
      path="/dashboard"
      title="Dashboard"
      text="Your pickups, waste and payments in numbers."
      // Without an active request, the card below already has this button
      action={(data) =>
        data?.next !== null && <LinkButton href={requestPickupPath}>Request pickup</LinkButton>
      }
      cardCount={6}
    >
      {(data) => (
        <>
          <CustomerNext name={name} request={data.next} />
          <StatCards cards={getCards(data.cards)} />
          <div className="grid gap-5 xl:grid-cols-2">
            <RecentRequests requests={data.recentRequests} />
            <StatusCard
              title="Request status overview"
              description="Number of your requests in each status"
              statusCounts={data.statusCounts}
              emptyText="Your requests are counted here."
            />
          </div>
        </>
      )}
    </DashboardPage>
  );
}
