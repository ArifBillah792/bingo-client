"use client";

import { ResourceManager } from "@/components/admin/resource-manager";
import { FormField } from "@/components/auth/form-field";
import { PasswordField } from "@/components/auth/password-field";
import { editOperatorSchema, operatorSchema } from "@/lib/admin-schemas";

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

// Requests are built in Phase 5. Until then every operator has none.
function OperatorWork() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <section className="rounded-lg border border-dashed p-4">
        <h3 className="font-medium">Assigned requests</h3>
        <p className="mt-1 text-muted-foreground">No requests assigned yet.</p>
      </section>
      <section className="rounded-lg border border-dashed p-4">
        <h3 className="font-medium">Collection statistics</h3>
        <p className="mt-1 text-muted-foreground">Shown after the first collection.</p>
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
  renderExtra: () => <OperatorWork />,
};

export function OperatorManager() {
  return <ResourceManager resource={resource} />;
}
