"use client";

import Link from "next/link";
import { ListPagination } from "@/components/admin/list-pagination";
import { ListToolbar, requestSortOptions } from "@/components/admin/list-toolbar";
import { TableSkeleton } from "@/components/admin/resource-table";
import { LinkButton } from "@/components/link-button";
import { RecyclingTable } from "@/components/requests/recycling-table";
import { PaymentStatusBadge, RequestStatusBadge } from "@/components/requests/status-badges";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatDay, formatPrice, formatWeight } from "@/lib/format";
import { requestPickupPath } from "@/lib/roles";
import { paymentStatuses, requestStatuses, toOptions } from "@/lib/request-status";
import { useList } from "@/lib/use-list";

const sortFilter = { name: "sort", label: "Sort by", options: requestSortOptions };
const statusFilter = {
  name: "status",
  label: "Filter by request status",
  options: [["all", "All statuses"], ...toOptions(requestStatuses)],
};
const paymentFilter = {
  name: "paymentStatus",
  label: "Filter by payment status",
  options: [
    ["all", "All payments"],
    ...toOptions(paymentStatuses),
    ["REVIEW", "Payment under review"],
  ],
};

// An operator gets a request only after it was approved
const operatorStatusFilter = {
  ...statusFilter,
  options: statusFilter.options.filter(([value]) => value !== "REQUESTED"),
};

const recyclingStatusFilter = {
  ...statusFilter,
  options: [
    ["all", "All"],
    ["PAID", "To process"],
    ["COMPLETED", "Finished"],
  ],
};

// What is different in the list of each role. "recycling" is a second list for operators.
const views = {
  customer: {
    apiPath: "/requests",
    pagePath: "/dashboard/requests",
    title: "My requests",
    text: "All your pickups and how far they are.",
    placeholder: "Search by request number",
    filters: [statusFilter, sortFilter],
    emptyText: "No requests yet. Request your first pickup.",
  },
  operator: {
    apiPath: "/operator/requests",
    pagePath: "/operator/requests",
    title: "Assigned requests",
    text: "The pickups that our team gave to you.",
    placeholder: "Search by number, customer or address",
    filters: [operatorStatusFilter, sortFilter],
    emptyText: "No requests yet. You see them here when an admin gives you one.",
  },
  recycling: {
    apiPath: "/operator/recycling",
    pagePath: "/operator/requests",
    title: "Recycling",
    text: "Paid requests to sort, and the ones you have finished. Open one to record the weights.",
    placeholder: "Search by number, customer or category",
    filters: [recyclingStatusFilter, sortFilter],
    emptyText: "Nothing to sort yet. Requests appear here after the customer has paid.",
  },
  admin: {
    apiPath: "/admin/requests",
    pagePath: "/admin/requests",
    title: "Collection requests",
    text: "Check new requests and give them to an operator.",
    placeholder: "Search by number or customer name",
    filters: [statusFilter, paymentFilter, sortFilter],
    emptyText: "No requests yet. New ones from customers appear here.",
  },
};

function RequestTable({ items, pagePath, isAdmin }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Request</TableHead>
          {isAdmin && <TableHead className="hidden md:table-cell">Customer</TableHead>}
          <TableHead className="hidden xl:table-cell">Waste</TableHead>
          <TableHead className="hidden lg:table-cell">Preferred pickup</TableHead>
          <TableHead className="hidden sm:table-cell">Fee</TableHead>
          <TableHead>Status</TableHead>
          {isAdmin && <TableHead className="hidden sm:table-cell">Payment</TableHead>}
          <TableHead className="hidden text-right sm:table-cell">Details</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((request) => {
          const href = `${pagePath}/${request._id}`;
          return (
            <TableRow key={request._id}>
              <TableCell className="whitespace-normal">
                <Link href={href} className="font-medium text-primary hover:underline">
                  {request.requestNumber}
                </Link>
                {isAdmin && <p className="wrap-anywhere md:hidden">{request.customer.name}</p>}
                <p className="text-muted-foreground">{formatDate(request.createdAt)}</p>
              </TableCell>
              {isAdmin && (
                <TableCell className="hidden whitespace-normal wrap-anywhere md:table-cell">
                  {request.customer.name}
                </TableCell>
              )}
              <TableCell className="hidden max-w-56 truncate xl:table-cell">
                {request.items.map((item) => item.categoryName).join(", ")}
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                {formatDay(request.pickup.preferredDate)}
                <p className="text-muted-foreground">{request.pickup.preferredSlot}</p>
              </TableCell>
              <TableCell className="hidden tabular-nums sm:table-cell">
                {formatPrice(request.finalFee ?? request.estimatedFee)}
                <p className="text-muted-foreground">
                  {request.finalFee === undefined ? "Estimated" : "Final"}
                </p>
              </TableCell>
              <TableCell>
                <RequestStatusBadge status={request.status} />
              </TableCell>
              {isAdmin && (
                <TableCell className="hidden sm:table-cell">
                  <PaymentStatusBadge status={request.paymentStatus} />
                </TableCell>
              )}
              <TableCell className="hidden text-right sm:table-cell">
                <LinkButton href={href} variant="outline" aria-label={`View ${request.requestNumber}`}>
                  View
                </LinkButton>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

// Operators need the address, date and weight of every pickup. On phones, where there
// is no room for more columns, everything is in the first one.
function OperatorTable({ items, pagePath }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Request</TableHead>
          <TableHead className="hidden md:table-cell">Pickup address</TableHead>
          <TableHead className="hidden md:table-cell">Preferred pickup</TableHead>
          <TableHead className="hidden md:table-cell">Waste</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((request) => {
          const { address, areaName, preferredDate, preferredSlot } = request.pickup;
          const waste = request.items.map((item) => item.categoryName).join(", ");
          // toFixed and Number remove small errors like 0.30000000000000004
          const weight = Number(
            request.items.reduce((sum, item) => sum + item.estimatedWeight, 0).toFixed(2)
          );
          return (
            <TableRow key={request._id}>
              <TableCell className="whitespace-normal">
                <Link
                  href={`${pagePath}/${request._id}`}
                  className="font-medium whitespace-nowrap text-primary hover:underline"
                >
                  {request.requestNumber}
                </Link>
                <p className="wrap-anywhere">{request.customer.name}</p>
                <div className="space-y-1 text-muted-foreground md:hidden">
                  <p className="wrap-anywhere">{`${address}, ${areaName}`}</p>
                  <p>{`${formatDay(preferredDate)}, ${preferredSlot}`}</p>
                  <p className="wrap-anywhere">{`${waste} (about ${formatWeight(weight)})`}</p>
                </div>
              </TableCell>
              <TableCell className="hidden whitespace-normal wrap-anywhere md:table-cell">
                {address}
                <p className="text-muted-foreground">{areaName}</p>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {formatDay(preferredDate)}
                <p className="text-muted-foreground">{preferredSlot}</p>
              </TableCell>
              <TableCell className="hidden whitespace-normal wrap-anywhere md:table-cell">
                {waste}
                <p className="text-muted-foreground">About {formatWeight(weight)}</p>
              </TableCell>
              <TableCell>
                <RequestStatusBadge status={request.status} />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

const tables = {
  customer: RequestTable,
  operator: OperatorTable,
  recycling: RecyclingTable,
  admin: RequestTable,
};

// Takes the filters from the URL, like ?status=REQUESTED. A value that is not in the
// select is ignored, because anybody can type anything into a URL.
function getUrlFilters(filters, urlQuery) {
  const known = filters.filter(({ name, options }) =>
    options.some(([value]) => value === urlQuery[name])
  );
  return Object.fromEntries(known.map(({ name }) => [name, urlQuery[name]]));
}

// The request list of all three roles. The API decides which requests are in it.
// role: a key of "views", so "recycling" is possible too
// urlQuery: the filters that a dashboard link has already chosen
export function RequestList({ role, urlQuery = {} }) {
  const view = views[role];
  const list = useList(view.apiPath, getUrlFilters(view.filters, urlQuery));
  const { search, status, paymentStatus = "all" } = list.query;
  const isFiltered = search !== "" || status !== "all" || paymentStatus !== "all";
  const ListTable = tables[role];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{view.title}</h1>
          <p className="mt-1 text-muted-foreground">{view.text}</p>
        </div>
        {role === "customer" && <LinkButton href={requestPickupPath}>Request pickup</LinkButton>}
      </div>

      <ListToolbar
        query={list.query}
        setFilter={list.setFilter}
        placeholder={view.placeholder}
        filters={view.filters}
      />

      <div className="overflow-hidden rounded-xl border bg-card">
        {list.loading ? (
          <TableSkeleton />
        ) : list.error ? (
          <div role="alert" className="space-y-3 p-10 text-center">
            <p className="text-destructive">{list.error}</p>
            <Button variant="outline" onClick={list.reload}>
              Try again
            </Button>
          </div>
        ) : list.items.length === 0 ? (
          <p className="p-10 text-center text-muted-foreground">
            {isFiltered ? "No requests match your search." : view.emptyText}
          </p>
        ) : (
          <ListTable items={list.items} pagePath={view.pagePath} isAdmin={role === "admin"} />
        )}
      </div>

      {!list.loading && list.items.length > 0 && (
        <ListPagination meta={list.meta} onPageChange={(page) => list.setFilter({ page })} />
      )}
    </div>
  );
}
