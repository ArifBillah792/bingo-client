"use client";

import { CalendarClock, CircleCheck, ClipboardList, Inbox, Truck } from "lucide-react";
import { MonthCard, WeightCard } from "@/components/dashboard/chart-cards";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { OperatorNext } from "@/components/dashboard/operator-next";
import { StatCards } from "@/components/dashboard/stat-cards";
import { formatWeight } from "@/lib/format";

const getCards = (cards) => [
  { label: "Total assigned requests", value: cards.totalRequests, icon: ClipboardList },
  { label: "New assigned requests", value: cards.newRequests, note: "Need a pickup date", icon: Inbox },
  { label: "Scheduled pickups", value: cards.scheduledPickups, note: "Ready to collect", icon: CalendarClock },
  { label: "Collected requests", value: cards.collectedRequests, note: "Not completed yet", icon: Truck },
  { label: "Completed requests", value: cards.completedRequests, note: "Paid and sorted", icon: CircleCheck },
];

export function OperatorDashboard({ name }) {
  return (
    <DashboardPage
      path="/operator/dashboard"
      title={`Welcome, ${name}`}
      text="Your assigned pickups and the waste you collected."
      cardCount={5}
    >
      {(data) => (
        <>
          <OperatorNext next={data.next} />
          <StatCards cards={getCards(data.cards)} />
          <div className="grid gap-5 xl:grid-cols-2">
            <MonthCard
              title="Collection statistics"
              description="Number of pickups you collected, last 6 months"
              data={data.byMonth}
              dataKey="collections"
              name="Collections"
              format={String}
              emptyText="No collections in the last 6 months."
            />
            <MonthCard
              title="Total collected waste"
              description={`${formatWeight(data.collectedWeight)} in total. The chart shows kg per month, last 6 months.`}
              data={data.byMonth}
              dataKey="weight"
              name="Collected"
              format={formatWeight}
              emptyText="No waste collected in the last 6 months."
            />
          </div>
          <WeightCard
            title="Waste category distribution"
            description="Collected weight of each category in kg"
            data={data.byCategory}
            emptyText="Shown after your first collection."
          />
        </>
      )}
    </DashboardPage>
  );
}
