import { ProcessingStatusBadge } from "@/components/requests/status-badges";
import { formatWeight } from "@/lib/format";
import { getRecyclingRows, sumWeights } from "@/lib/recycling";

function Weight({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="tabular-nums">{formatWeight(value)}</dd>
    </div>
  );
}

// How the collected waste was sorted. Customer, operator and admin see the same summary.
export function RecyclingSummary({ request }) {
  if (request.status !== "PAID" && request.status !== "COMPLETED") {
    return (
      <p className="text-sm text-muted-foreground">
        Shown here after the waste has been collected, paid for and sorted.
      </p>
    );
  }

  const rows = getRecyclingRows(request);
  const records = rows.filter((row) => row.record).map((row) => row.record);

  return (
    <div className="space-y-4 text-sm">
      {records.length > 0 && (
        <dl className="grid grid-cols-2 gap-3 rounded-lg bg-muted p-3 font-medium">
          <Weight label="Total recyclable" value={sumWeights(records.map((r) => r.recyclableWeight))} />
          <Weight
            label="Total non-recyclable"
            value={sumWeights(records.map((r) => r.nonRecyclableWeight))}
          />
        </dl>
      )}
      <ul className="divide-y">
        {rows.map(({ categoryId, categoryName, actualWeight, status, record }) => (
          <li key={categoryId} className="space-y-2 py-3 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="min-w-0 font-medium wrap-anywhere">{categoryName}</p>
              <ProcessingStatusBadge status={status} />
            </div>
            {record && (
              <>
                <dl className="grid grid-cols-3 gap-3">
                  <Weight label="Collected" value={actualWeight} />
                  <Weight label="Recyclable" value={record.recyclableWeight} />
                  <Weight label="Non-recyclable" value={record.nonRecyclableWeight} />
                </dl>
                {record.centerName && (
                  <p className="wrap-anywhere">
                    <span className="text-muted-foreground">Recycling center: </span>
                    {record.centerName}
                  </p>
                )}
                {record.notes && (
                  <p className="wrap-anywhere whitespace-pre-line">
                    <span className="text-muted-foreground">Notes: </span>
                    {record.notes}
                  </p>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
