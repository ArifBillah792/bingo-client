"use client";

import { ResourceManager } from "@/components/admin/resource-manager";
import { TextareaField } from "@/components/admin/textarea-field";
import { FormField } from "@/components/auth/form-field";
import { areaSchema } from "@/lib/admin-schemas";

function AreaFields({ item, errors }) {
  return (
    <>
      <FormField name="name" label="Area name" defaultValue={item?.name} error={errors.name?.[0]} />
      <FormField
        name="city"
        label="City or district"
        defaultValue={item?.city}
        error={errors.city?.[0]}
      />
      <TextareaField
        name="description"
        label="Short description"
        defaultValue={item?.description}
        error={errors.description?.[0]}
      />
    </>
  );
}

const resource = {
  path: "/admin/areas",
  title: "Service areas",
  description: "The places where BinGo collects waste.",
  singular: "service area",
  plural: "service areas",
  searchPlaceholder: "Search by area or city",
  deactivateText: "Customers will not be able to choose it in new requests. Old requests do not change.",
  schema: areaSchema,
  Fields: AreaFields,
  columns: [
    {
      label: "Area",
      className: "font-medium whitespace-normal wrap-anywhere",
      render: (item) => item.name,
    },
    {
      label: "City or district",
      className: "hidden whitespace-normal md:table-cell",
      render: (item) => item.city,
    },
    {
      label: "Description",
      className: "hidden max-w-64 truncate xl:table-cell",
      render: (item) => item.description,
    },
  ],
  getDetails: (item) => [
    ["City or district", item.city],
    ["Description", item.description],
  ],
};

export function AreaManager() {
  return <ResourceManager resource={resource} />;
}
