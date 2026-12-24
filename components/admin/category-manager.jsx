"use client";

import Image from "next/image";
import { ImageField } from "@/components/admin/image-field";
import { ResourceManager } from "@/components/admin/resource-manager";
import { TextareaField } from "@/components/admin/textarea-field";
import { FormField } from "@/components/auth/form-field";
import { categorySchema } from "@/lib/admin-schemas";

const formatPrice = (price) => `৳${price.toFixed(2)}`;

function CategoryFields({ item, errors, onUploading }) {
  return (
    <>
      <FormField name="name" label="Name" defaultValue={item?.name} error={errors.name?.[0]} />
      <TextareaField
        name="description"
        label="Description"
        defaultValue={item?.description}
        error={errors.description?.[0]}
      />
      <TextareaField
        name="acceptedExamples"
        label="Accepted examples (separate with commas)"
        placeholder="Water bottles, Food boxes, Shampoo bottles"
        defaultValue={item?.acceptedExamples.join(", ")}
        error={errors.acceptedExamples?.[0]}
      />
      <FormField
        name="pricePerKg"
        label="Price per kg (৳)"
        type="number"
        inputMode="decimal"
        min="0.01"
        step="0.01"
        defaultValue={item?.pricePerKg}
        error={errors.pricePerKg?.[0]}
      />
      <ImageField
        name="image"
        label="Image"
        defaultValue={item?.image}
        error={errors.image?.[0]}
        onUploading={onUploading}
      />
    </>
  );
}

const resource = {
  path: "/admin/categories",
  title: "Waste categories",
  description: "The types of waste customers can ask you to collect.",
  singular: "category",
  plural: "categories",
  searchPlaceholder: "Search by name, description or example",
  deactivateText: "Customers will not be able to choose it in new requests. Old requests do not change.",
  schema: categorySchema,
  Fields: CategoryFields,
  columns: [
    {
      label: "Category",
      className: "whitespace-normal",
      render: (item) => (
        <div className="flex items-center gap-3">
          <Image
            src={item.image}
            alt=""
            width={44}
            height={44}
            className="size-11 shrink-0 rounded-lg object-cover"
          />
          <span className="min-w-0 font-medium wrap-anywhere">{item.name}</span>
        </div>
      ),
    },
    {
      label: "Price per kg",
      className: "hidden md:table-cell",
      render: (item) => formatPrice(item.pricePerKg),
    },
    {
      label: "Accepted examples",
      className: "hidden max-w-64 truncate xl:table-cell",
      render: (item) => item.acceptedExamples.join(", "),
    },
  ],
  getDetails: (item) => [
    ["Description", item.description],
    ["Accepted", item.acceptedExamples.join(", ")],
    ["Price per kg", formatPrice(item.pricePerKg)],
  ],
  renderImage: (item) => (
    <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
      <Image src={item.image} alt={item.name} fill sizes="480px" className="object-cover" />
    </div>
  ),
};

export function CategoryManager() {
  return <ResourceManager resource={resource} />;
}
