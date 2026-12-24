"use client";

import Link from "next/link";
import { ListPagination } from "@/components/admin/list-pagination";
import { ListToolbar, requestSortOptions } from "@/components/admin/list-toolbar";
import { TableSkeleton } from "@/components/admin/resource-table";
import { LinkButton } from "@/components/link-button";
import { TransactionStatusBadge } from "@/components/requests/status-badges";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateTime, formatPrice } from "@/lib/format";
import { toOptions, transactionStatuses } from "@/lib/request-status";
import { useList } from "@/lib/use-list";

const filters = [
  {
    name: "status",
    label: "Filter by payment status",
    options: [["all", "All payments"], ...toOptions(transactionStatuses)],
  },
  { name: "sort", label: "Sort by", options: requestSortOptions },
];

function PaymentTable({ items }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Request</TableHead>
          <TableHead className="hidden lg:table-cell">Transaction ID</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead className="hidden xl:table-cell">Method</TableHead>
          <TableHead className="hidden md:table-cell">Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden text-right sm:table-cell">Details</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((payment) => {
          const href = `/dashboard/payments/${payment.tranId}`;
          const date = formatDateTime(payment.paidAt ?? payment.createdAt);
          return (
            <TableRow key={payment._id}>
              <TableCell className="whitespace-normal">
                <Link href={href} className="font-medium text-primary hover:underline">
                  {payment.requestNumber}
                </Link>
                {/* Small screens have no room for these two columns */}
                <p className="text-xs wrap-anywhere text-muted-foreground lg:hidden">{payment.tranId}</p>
                <p className="text-xs text-muted-foreground md:hidden">{date}</p>
              </TableCell>
              <TableCell className="hidden lg:table-cell">{payment.tranId}</TableCell>
              <TableCell className="tabular-nums">{formatPrice(payment.amount)}</TableCell>
              <TableCell className="hidden whitespace-normal xl:table-cell">
                {payment.method ?? "None"}
              </TableCell>
              <TableCell className="hidden md:table-cell">{date}</TableCell>
              <TableCell>
                <TransactionStatusBadge status={payment.status} />
              </TableCell>
              <TableCell className="hidden text-right sm:table-cell">
                <LinkButton href={href} variant="outline" aria-label={`View payment ${payment.tranId}`}>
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

export function PaymentList() {
  const list = useList("/payments");
  const isFiltered = list.query.search !== "" || list.query.status !== "all";

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Payments</h1>
        <p className="mt-1 text-muted-foreground">Every payment you made or tried to make.</p>
      </div>

      <ListToolbar
        query={list.query}
        setFilter={list.setFilter}
        placeholder="Search by request number or transaction ID"
        filters={filters}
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
              ? "No payments match your search."
              : "No payments yet. You can pay after your waste is collected."}
          </p>
        ) : (
          <PaymentTable items={list.items} />
        )}
      </div>

      {!list.loading && list.items.length > 0 && (
        <ListPagination meta={list.meta} onPageChange={(page) => list.setFilter({ page })} />
      )}
    </div>
  );
}
