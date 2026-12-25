import Link from "next/link";
import { RequestStatusBadge } from "@/components/requests/status-badges";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatWeight } from "@/lib/format";
import { getRecyclingRows, sumWeights } from "@/lib/recycling";

// The rows of /operator/recycling. "Sorted" counts the categories that are processed.
export function RecyclingTable({ items, pagePath }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Request</TableHead>
          <TableHead className="hidden md:table-cell">Collected waste</TableHead>
          <TableHead>Sorted</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((request) => {
          // Categories with 0 kg have nothing to sort
          const rows = getRecyclingRows(request).filter((row) => row.status !== "NOTHING");
          const done = rows.filter((row) => row.status === "PROCESSED").length;
          const waste = rows.map((row) => row.categoryName).join(", ");
          const weight = formatWeight(sumWeights(rows.map((row) => row.actualWeight)));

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
                <p className="wrap-anywhere text-muted-foreground md:hidden">{`${waste} (${weight})`}</p>
              </TableCell>
              <TableCell className="hidden whitespace-normal wrap-anywhere md:table-cell">
                {waste}
                <p className="text-muted-foreground">{weight}</p>
              </TableCell>
              <TableCell className="tabular-nums">
                {done} of {rows.length}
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
