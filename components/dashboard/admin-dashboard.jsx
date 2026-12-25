"use client";

import {
  CalendarClock,
  CircleCheck,
  ClipboardList,
  Hourglass,
  Recycle,
  Truck,
  Users,
  Wallet,
  Weight,
} from "lucide-react";
import { AdminNext } from "@/components/dashboard/admin-next";
import {
  getPercent,
  MonthCard,
  RecyclingCard,
  StatusCard,
  WeightCard,
} from "@/components/dashboard/chart-cards";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { StatCards } from "@/components/dashboard/stat-cards";
import { formatPrice, formatWeight } from "@/lib/format";
import { sumWeights } from "@/lib/recycling";

const getCards = (cards) => [
  { label: "Total customers", value: cards.totalCustomers, icon: Users },
  { label: "Total operators", value: cards.totalOperators, icon: Truck },
  { label: "Total collection requests", value: cards.totalRequests, icon: ClipboardList },
  { label: "Pending requests", value: cards.pendingRequests, note: "Waiting for approval", icon: Hourglass },
  { label: "Scheduled pickups", value: cards.scheduledPickups, note: "Date is confirmed", icon: CalendarClock },
  { label: "Completed requests", value: cards.completedRequests, note: "Paid and sorted", icon: CircleCheck },
  { label: "Total waste collected", value: formatWeight(cards.collectedWeight), note: "Weighed at pickup", icon: Weight },
  { label: "Total recycled waste", value: formatWeight(cards.recycledWeight), note: "Recyclable part after sorting", icon: Recycle },
  { label: "Total revenue", value: formatPrice(cards.revenue), note: "Verified payments", icon: Wallet },
];

function getRecyclingText({ recyclable, nonRecyclable }) {
  const total = sumWeights([recyclable, nonRecyclable]);
  return `${formatWeight(recyclable)} recyclable (${getPercent(recyclable, total)}) and ${formatWeight(nonRecyclable)} non-recyclable`;
}

export function AdminDashboard() {
  return (
    <DashboardPage
      path="/admin/dashboard"
      title="Dashboard"
      text="All requests, waste and payments of BinGo."
      cardCount={9}
    >
      {(data) => (
        <>
          <AdminNext next={data.next} />
          <StatCards cards={getCards(data.cards)} />
          <div className="grid gap-5 xl:grid-cols-2">
            <MonthCard
              title="Monthly collection requests"
              description="Number of new requests, last 6 months"
              data={data.requestsByMonth}
              dataKey="requests"
              name="Requests"
              format={String}
              emptyText="No requests in the last 6 months."
            />
            <MonthCard
              title="Monthly revenue"
              description="Verified payments in ৳, last 6 months"
              data={data.revenueByMonth}
              dataKey="revenue"
              name="Revenue"
              format={formatPrice}
              prefix="৳"
              emptyText="No payments in the last 6 months."
            />
            <MonthCard
              title="Monthly collected waste"
              description="Collected weight in kg, last 6 months"
              data={data.collectionsByMonth}
              dataKey="weight"
              name="Collected"
              format={formatWeight}
              emptyText="No waste collected in the last 6 months."
            />
            <WeightCard
              title="Waste category distribution"
              description="Collected weight of each category in kg"
              data={data.byCategory}
              emptyText="Shown after the first collection."
            />
            <RecyclingCard
              title="Recycled and non-recycled waste"
              description={getRecyclingText(data.recycling)}
              nameLabel="Category"
              data={data.recyclingByCategory}
              emptyText="Shown after the first waste is sorted."
            />
            <StatusCard
              title="Request status distribution"
              description="Number of requests in each status"
              statusCounts={data.statusCounts}
              emptyText="Shown after the first request."
            />
            <WeightCard
              title="Collection by area"
              description="Collected weight of each service area in kg"
              data={data.byArea}
              emptyText="Shown after the first collection."
            />
            <RecyclingCard
              title="Recycling center performance"
              description="Sorted waste for which the operator chose a center, in kg"
              nameLabel="Center"
              data={data.recyclingByCenter}
              emptyText="Shown when an operator chooses a center while sorting."
            />
          </div>
        </>
      )}
    </DashboardPage>
  );
}
