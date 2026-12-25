"use client";

import Link from "next/link";
import { KeyRound } from "lucide-react";
import { PasswordDialog } from "@/components/admin/password-dialog";
import { ResourceManager } from "@/components/admin/resource-manager";
import { FormField } from "@/components/auth/form-field";
import { PasswordField } from "@/components/auth/password-field";
import { RequestStatusBadge } from "@/components/requests/status-badges";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { editOperatorSchema, operatorSchema } from "@/lib/admin-schemas";
import { formatWeight } from "@/lib/format";
import { useApiData } from "@/lib/use-api-data";
import { useList } from "@/lib/use-list";

// autoComplete="off" stops the browser from filling in the admin's own details
function OperatorFields({ item, errors }) {
  return (
    <>
      <FormField
        name="name"
        label="Full name"
        autoComplete="off"
        defaultValue={item?.name}
        error={errors.name?.[0]}
      />
      <FormField
        name="email"
        label="Email"
        type="email"
        autoComplete="off"
        defaultValue={item?.email}
        error={errors.email?.[0]}
      />
      <FormField
        name="phone"
        label="Phone number"
        type="tel"
        autoComplete="off"
        placeholder="01712345678"
        defaultValue={item?.phone}
        error={errors.phone?.[0]}
      />
      {!item && (
        <PasswordField
          label="Temporary password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          error={errors.password?.[0]}
        />
      )}
    </>
  );
}

// The numbers of one operator, calculated by MongoDB from the real records
function OperatorStatistics({ operatorId }) {
  const { data, error, loading } = useApiData(`/admin/operators/${operatorId}/statistics`);
  if (loading) return <Skeleton className="mt-2 h-32" />;
  if (error) return <p className="mt-1 text-destructive">{error}</p>;

  const rows = [
    ["Assigned", data.totalRequests],
    ["New", data.newRequests],
    ["Scheduled", data.scheduledPickups],
    ["Collected, not completed", data.collectedRequests],
    ["Completed", data.completedRequests],
    ["Waste collected", formatWeight(data.collectedWeight)],
    ["Recyclable waste", formatWeight(data.recycledWeight)],
  ];
  return (
    <dl className="mt-2 space-y-2">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-3">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="font-medium tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// The newest requests of one operator, and the statistics
function OperatorWork({ operatorId }) {
  const { loading, error, items, meta } = useList(`/admin/requests?operatorId=${operatorId}`);

  return (
    <div className="space-y-3">
      <section className="rounded-lg border p-4">
        <h3 className="font-medium">Assigned requests{meta ? ` (${meta.total})` : ""}</h3>
        {loading ? (
          <Skeleton className="mt-2 h-6" />
        ) : error ? (
          <p className="mt-1 text-destructive">{error}</p>
        ) : items.length === 0 ? (
          <p className="mt-1 text-muted-foreground">No requests assigned yet.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {items.slice(0, 5).map((request) => (
              <li key={request._id} className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/admin/requests/${request._id}`}
                  className="text-primary hover:underline"
                >
                  {request.requestNumber}
                </Link>
                <RequestStatusBadge status={request.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="rounded-lg border p-4">
        <h3 className="font-medium">Collection statistics</h3>
        <OperatorStatistics operatorId={operatorId} />
      </section>
    </div>
  );
}

const resource = {
  path: "/admin/operators",
  title: "Operators",
  description: "The team members who collect and sort the waste.",
  singular: "operator",
  plural: "operators",
  searchPlaceholder: "Search by name, email or phone",
  editText: "The operator's password does not change.",
  deactivateText: "The operator is logged out at once and cannot log in until you activate the account again.",
  schema: operatorSchema,
  editSchema: editOperatorSchema,
  Fields: OperatorFields,
  columns: [
    {
      label: "Operator",
      className: "font-medium whitespace-normal wrap-anywhere",
      render: (item) => item.name,
    },
    {
      label: "Email",
      className: "hidden max-w-64 truncate md:table-cell",
      render: (item) => item.email,
    },
    {
      label: "Phone",
      className: "hidden xl:table-cell",
      render: (item) => item.phone,
    },
  ],
  getDetails: (item) => [
    ["Email", item.email],
    ["Phone", item.phone],
  ],
  renderExtra: (item, openDialog) => (
    <>
      <OperatorWork operatorId={item._id} />
      <Button variant="outline" onClick={() => openDialog("extra", item)}>
        <KeyRound /> Set a new password
      </Button>
    </>
  ),
  ExtraDialog: PasswordDialog,
};

export function OperatorManager() {
  return <ResourceManager resource={resource} />;
}
