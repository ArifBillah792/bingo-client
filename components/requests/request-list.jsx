"use client";

import Link from "next/link";
import { ListPagination } from "@/components/admin/list-pagination";
import { ListToolbar, requestSortOptions } from "@/components/admin/list-toolbar";
import { TableSkeleton } from "@/components/admin/resource-table";
import { LinkButton } from "@/components/link-button";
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
import { formatDate, formatDay, formatPrice } from "@/lib/format";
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
  options: [["all", "All payments"], ...toOptions(paymentStatuses)],
};

const customerFilters = [statusFilter, sortFilter];
const adminFilters = [statusFilter, paymentFilter, sortFilter];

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

// The request list of customers and admins. The API decides which requests are in it.
export function RequestList({ isAdmin = false }) {
  const list = useList(isAdmin ? "/admin/requests" : "/requests");
  const { search, status, paymentStatus = "all" } = list.query;
  const isFiltered = search !== "" || status !== "all" || paymentStatus !== "all";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            {isAdmin ? "Collection requests" : "My requests"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {isAdmin
              ? "Check new requests and give them to an operator."
              : "All your pickups and how far they are."}
          </p>
        </div>
        {!isAdmin && <LinkButton href={requestPickupPath}>Request pickup</LinkButton>}
      </div>

      <ListToolbar
        query={list.query}
        setFilter={list.setFilter}
        placeholder={isAdmin ? "Search by number or customer name" : "Search by request number"}
        filters={isAdmin ? adminFilters : customerFilters}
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
            {isFiltered
              ? "No requests match your search."
              : isAdmin
                ? "No requests yet. New ones from customers appear here."
                : "No requests yet. Request your first pickup."}
          </p>
        ) : (
          <RequestTable
            items={list.items}
            pagePath={isAdmin ? "/admin/requests" : "/dashboard/requests"}
            isAdmin={isAdmin}
          />
        )}
      </div>

      {!list.loading && list.items.length > 0 && (
        <ListPagination meta={list.meta} onPageChange={(page) => list.setFilter({ page })} />
      )}
    </div>
  );
}
