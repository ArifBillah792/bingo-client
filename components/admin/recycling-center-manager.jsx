"use client";

import { ResourceManager } from "@/components/admin/resource-manager";
import { FormField } from "@/components/auth/form-field";
import { recyclingCenterSchema } from "@/lib/admin-schemas";

function RecyclingCenterFields({ item, errors }) {
  return (
    <>
      <FormField name="name" label="Name" defaultValue={item?.name} error={errors.name?.[0]} />
      <FormField
        name="address"
        label="Address"
        defaultValue={item?.address}
        error={errors.address?.[0]}
      />
      <FormField
        name="contact"
        label="Contact (phone or email)"
        defaultValue={item?.contact}
        error={errors.contact?.[0]}
      />
    </>
  );
}

const resource = {
  path: "/admin/recycling-centers",
  title: "Recycling centers",
  description: "The places where operators take sorted waste.",
  singular: "recycling center",
  plural: "recycling centers",
  searchPlaceholder: "Search by name, address or contact",
  deactivateText: "Operators will not be able to choose it for new records. Old records do not change.",
  schema: recyclingCenterSchema,
  Fields: RecyclingCenterFields,
  columns: [
    {
      label: "Center",
      className: "font-medium whitespace-normal wrap-anywhere",
      render: (item) => item.name,
    },
    {
      label: "Address",
      className: "hidden max-w-64 truncate md:table-cell",
      render: (item) => item.address,
    },
    {
      label: "Contact",
      className: "hidden xl:table-cell",
      render: (item) => item.contact,
    },
  ],
  getDetails: (item) => [
    ["Address", item.address],
    ["Contact", item.contact],
  ],
};

export function RecyclingCenterManager() {
  return <ResourceManager resource={resource} />;
}
