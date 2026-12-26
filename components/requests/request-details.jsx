import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CategoryImage } from "@/components/public/category-image";
import { RecyclingSummary } from "@/components/requests/recycling-summary";
import {
  PaymentStatusBadge,
  RequestStatusBadge,
  TransactionStatusBadge,
} from "@/components/requests/status-badges";
import { StatusTimeline } from "@/components/requests/status-timeline";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime, formatDay, formatPrice, formatWeight } from "@/lib/format";

export function Section({ title, children }) {
  return (
    <section className="rounded-xl border bg-card p-4 sm:p-5">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

// rows: [[label, value], ...]
export function Rows({ rows }) {
  return (
    <dl className="space-y-3 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-0.5 sm:grid-cols-[10rem_1fr] sm:gap-3">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="min-w-0 wrap-anywhere whitespace-pre-line">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// For admins and operators. A customer does not need to see their own details here.
export function CustomerSection({ customer }) {
  return (
    <Section title="Customer">
      <Rows
        rows={[
          ["Name", customer.name],
          ["Email", customer.email],
          ["Phone", customer.phone],
        ]}
      />
    </Section>
  );
}

// What the operator saved when the waste was collected
function CollectionSection({ collection }) {
  if (!collection?.date) {
    return (
      <Section title="Collection">
        <p className="text-sm text-muted-foreground">The waste has not been collected yet.</p>
      </Section>
    );
  }
  return (
    <Section title="Collection">
      <Rows
        rows={[
          ["Collected on", formatDateTime(collection.date)],
          ["Notes", collection.notes || "None"],
        ]}
      />
      {collection.proofImage && (
        <a
          href={collection.proofImage}
          target="_blank"
          rel="noreferrer"
          className="relative mt-4 block aspect-video max-w-sm overflow-hidden rounded-lg bg-muted"
        >
          <CategoryImage
            category={{ name: "Photo of the collected waste", image: collection.proofImage }}
            sizes="384px"
            className="object-cover"
          />
        </a>
      )}
    </Section>
  );
}

function WasteItem({ item }) {
  return (
    <li className="flex gap-3 py-3 first:pt-0 last:pb-0">
      {item.image && (
        <a
          href={item.image}
          target="_blank"
          rel="noreferrer"
          className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted"
        >
          <CategoryImage
            category={{ name: `Photo of ${item.categoryName}`, image: item.image }}
            sizes="64px"
            className="object-cover"
          />
        </a>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-medium wrap-anywhere">{item.categoryName}</p>
        <p className="text-muted-foreground">{formatPrice(item.unitPrice)} per kg</p>
        {item.description && <p className="mt-1 wrap-anywhere">{item.description}</p>}
      </div>
      <dl className="shrink-0 text-right tabular-nums">
        <dt className="text-xs text-muted-foreground">Estimated</dt>
        <dd>{formatWeight(item.estimatedWeight)}</dd>
        <dt className="mt-1 text-xs text-muted-foreground">Actual</dt>
        <dd>{item.actualWeight === undefined ? "Not weighed" : formatWeight(item.actualWeight)}</dd>
      </dl>
    </li>
  );
}

// Shown until the request is loaded, or when it cannot be loaded
export function RequestLoadState({ error, onRetry, listPath, backLabel = "Back to requests" }) {
  if (!error) {
    return (
      <div role="status" aria-label="Loading" className="space-y-5">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-64" />
        <Skeleton className="h-48" />
      </div>
    );
  }
  return (
    <div role="alert" className="space-y-4 rounded-xl border bg-card p-10 text-center">
      <p className="text-destructive">{error}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
        <Link href={listPath} className="self-center text-primary hover:underline">
          {backLabel}
        </Link>
      </div>
    </div>
  );
}

// Everything about one request. All three roles see the same details.
//   actions: the buttons next to the title     children: extra sections
export function RequestDetails({ request, listPath, actions, children }) {
  const { pickup, schedule, operator, collection } = request;

  return (
    <div className="space-y-5">
      <Link
        href={listPath}
        className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
      >
        <ArrowLeft className="size-4" /> All requests
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{request.requestNumber}</h1>
          <p className="mt-1 text-muted-foreground">Requested {formatDateTime(request.createdAt)}</p>
        </div>
        <div className="flex flex-wrap gap-2">{actions}</div>
      </div>

      {request.rejectionReason && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
          <p className="font-medium text-destructive">Why this request was rejected</p>
          <p className="mt-1 wrap-anywhere whitespace-pre-line">{request.rejectionReason}</p>
        </div>
      )}

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-5">
          {children}

          <Section title="Waste">
            <ul className="divide-y text-sm">
              {request.items.map((item) => (
                <WasteItem key={item.categoryId} item={item} />
              ))}
            </ul>
          </Section>

          <Section title="Pickup">
            <Rows
              rows={[
                ["Address", pickup.address],
                ["Area", pickup.areaName],
                ["Preferred date", `${formatDay(pickup.preferredDate)}, ${pickup.preferredSlot}`],
                [
                  "Scheduled date",
                  schedule?.date ? `${formatDay(schedule.date)}, ${schedule.slot}` : "Not confirmed yet",
                ],
                ["Instructions", pickup.instructions || "None"],
                [
                  "Operator",
                  operator ? `${operator.name}\n${operator.phone}` : "Not assigned yet",
                ],
              ]}
            />
          </Section>

          <CollectionSection collection={collection} />

          <Section title="Recycling summary">
            <RecyclingSummary request={request} />
          </Section>
        </div>

        <div className="min-w-0 space-y-5">
          <Section title="Fee">
            <Rows
              rows={[
                ["Estimated fee", formatPrice(request.estimatedFee)],
                [
                  "Final fee",
                  request.finalFee === undefined ? "After weighing" : formatPrice(request.finalFee),
                ],
                [
                  "Payment",
                  // Only the customer's page gets isPaymentInReview from the server
                  request.isPaymentInReview ? (
                    <TransactionStatusBadge key="payment" status="REVIEW" />
                  ) : (
                    <PaymentStatusBadge key="payment" status={request.paymentStatus} />
                  ),
                ],
                ["Collection", <RequestStatusBadge key="status" status={request.status} />],
              ]}
            />
          </Section>

          <Section title="Progress">
            <div className="text-sm">
              <StatusTimeline request={request} />
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
