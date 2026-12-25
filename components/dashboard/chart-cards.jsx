import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MonthChart, RecyclingChart, RowChart } from "@/components/dashboard/charts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatWeight } from "@/lib/format";
import { requestStatuses } from "@/lib/request-status";

// Frame of every chart. emptyText is shown when there is nothing to draw.
export function ChartCard({ title, description, isEmpty, emptyText, children }) {
  return (
    <Card className="hover-calm">
      <CardHeader>
        <CardTitle>
          <h2>{title}</h2>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {isEmpty ? (
          <p className="py-12 text-center text-muted-foreground">{emptyText}</p>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  );
}

export function MonthCard({ title, description, emptyText, ...chart }) {
  // Months without data are 0, so the chart is empty when every month is 0
  const isEmpty = chart.data.every((row) => row[chart.dataKey] === 0);
  return (
    <ChartCard title={title} description={description} isEmpty={isEmpty} emptyText={emptyText}>
      <MonthChart {...chart} />
    </ChartCard>
  );
}

// Collected weight of each category or area
export function WeightCard({ title, description, data, emptyText }) {
  return (
    <ChartCard title={title} description={description} isEmpty={data.length === 0} emptyText={emptyText}>
      <RowChart data={data} dataKey="weight" name="Collected" format={formatWeight} />
    </ChartCard>
  );
}

// statusCounts: { REQUESTED: 2, APPROVED: 0, ... }
export function StatusCard({ title, description, statusCounts, emptyText }) {
  const data = Object.entries(requestStatuses).map(([status, { label }]) => ({
    name: label,
    count: statusCounts[status],
  }));
  return (
    <ChartCard
      title={title}
      description={description}
      isEmpty={data.every((row) => row.count === 0)}
      emptyText={emptyText}
    >
      <RowChart data={data} dataKey="count" name="Requests" format={String} />
    </ChartCard>
  );
}

// Chart and table together: the table has the exact numbers, also on a phone.
// data: [{ _id, name, weight, recyclable, nonRecyclable }]
export function RecyclingCard({ title, description, nameLabel, data, emptyText }) {
  return (
    <ChartCard title={title} description={description} isEmpty={data.length === 0} emptyText={emptyText}>
      <RecyclingChart data={data} format={formatWeight} />
      <Table className="mt-4">
        <TableHeader>
          <TableRow>
            <TableHead>{nameLabel}</TableHead>
            <TableHead className="text-right">Sorted</TableHead>
            <TableHead className="text-right">Recyclable</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id}>
              <TableCell className="whitespace-normal wrap-anywhere">{row.name}</TableCell>
              <TableCell className="text-right tabular-nums">{formatWeight(row.weight)}</TableCell>
              <TableCell className="text-right tabular-nums">
                {formatWeight(row.recyclable)}
                <p className="text-muted-foreground">{getPercent(row.recyclable, row.weight)}</p>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ChartCard>
  );
}

// 15 of 20 is "75%". A saved weight is always above 0, but a total can be 0.
export const getPercent = (part, total) =>
  total === 0 ? "0%" : `${Math.round((part / total) * 100)}%`;
