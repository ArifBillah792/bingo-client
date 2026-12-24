"use client";

import { useState } from "react";
import { ImageField } from "@/components/admin/image-field";
import { NativeSelect } from "@/components/admin/native-select";
import { TextareaField } from "@/components/admin/textarea-field";
import { FormField } from "@/components/auth/form-field";
import { ActionDialog } from "@/components/requests/action-dialog";
import { Label } from "@/components/ui/label";
import { formatPrice, formatWeight } from "@/lib/format";
import { getItemFee, getToday, getTotalFee, isSlotOver, minPayment, pickupSlots } from "@/lib/pickup";
import { actualWeightSchema, scheduleSchema } from "@/lib/request-schemas";

// The three steps of an operator. Each dialog checks the form and gives clean values to onSave.

export function ScheduleDialog({ pickup, onSave, onClose }) {
  // Start with the time the customer asked for, unless it has already passed
  const isPast = isSlotOver(pickup.preferredDate, pickup.preferredSlot);

  return (
    <ActionDialog
      title="Confirm pickup date"
      description="The customer will see this date. You cannot change it later."
      submitLabel="Confirm date"
      onSubmit={(values) => {
        const result = scheduleSchema.safeParse(values);
        if (!result.success) throw new Error(result.error.issues[0].message);
        return onSave(result.data);
      }}
      onClose={onClose}
    >
      <FormField
        name="date"
        label="Pickup date"
        type="date"
        min={getToday()}
        defaultValue={isPast ? "" : pickup.preferredDate}
      />
      <div className="space-y-2">
        <Label htmlFor="slot">Time slot</Label>
        <NativeSelect
          id="slot"
          name="slot"
          defaultValue={pickup.preferredSlot}
          options={pickupSlots.map((slot) => [slot, slot])}
        />
      </div>
    </ActionDialog>
  );
}

export function CollectDialog({ items, onSave, onClose }) {
  const [weights, setWeights] = useState({}); // { categoryId: "2.5" }, text from the inputs
  const [errors, setErrors] = useState({}); // { categoryId: "Enter the weight" }
  const [uploading, setUploading] = useState(false);

  // Only a preview. The server calculates the fee that is saved.
  const previewFee = getTotalFee(
    items.map((item) => ({
      weight: Number(weights[item.categoryId]) || 0,
      unitPrice: item.unitPrice,
    }))
  );

  function handleSubmit({ proofImage, notes }) {
    const newErrors = {};
    const cleanWeights = items.map(({ categoryId }) => {
      const result = actualWeightSchema.safeParse(weights[categoryId] ?? "");
      if (!result.success) newErrors[categoryId] = result.error.issues[0].message;
      return { categoryId, actualWeight: result.data };
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) throw new Error("Check the weights above");
    if (cleanWeights.every((item) => item.actualWeight === 0)) {
      throw new Error("The total weight must be above 0");
    }
    if (previewFee < minPayment) {
      throw new Error(
        `The final fee is ${formatPrice(previewFee)}, but an online payment must be at least ${formatPrice(minPayment)}. Check the weights. If they are right, ask an admin to cancel the request.`
      );
    }

    // Empty optional fields are not sent
    return onSave({
      weights: cleanWeights,
      ...(proofImage && { proofImage }),
      ...(notes.trim() && { notes: notes.trim() }),
    });
  }

  return (
    <ActionDialog
      title="Record collection"
      description="Enter the real weight of each category. Check it well: it cannot be changed later."
      submitLabel={uploading ? "Uploading photo..." : "Save collection"}
      disabled={uploading}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      {items.map((item) => (
        <FormField
          key={item.categoryId}
          name={`weight-${item.categoryId}`}
          label={`${item.categoryName} in kg (estimated ${formatWeight(item.estimatedWeight)})`}
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={weights[item.categoryId] ?? ""}
          onChange={(event) => setWeights({ ...weights, [item.categoryId]: event.target.value })}
          error={errors[item.categoryId]}
        />
      ))}
      <p className="flex justify-between gap-3 rounded-lg bg-muted p-3 font-medium">
        Fee for these weights <span className="tabular-nums">{formatPrice(previewFee)}</span>
      </p>
      <ImageField
        name="proofImage"
        label="Photo of the collected waste (optional)"
        onUploading={setUploading}
        canRemove
      />
      <TextareaField name="notes" label="Notes (optional)" maxLength={500} />
    </ActionDialog>
  );
}

export function FeeDialog({ request, onSave, onClose }) {
  return (
    <ActionDialog
      title="Final fee"
      description="Calculated from the real weights and the prices saved in the request."
      submitLabel="Confirm fee"
      onSubmit={onSave}
      onClose={onClose}
    >
      <ul className="divide-y">
        {request.items.map((item) => (
          <li key={item.categoryId} className="flex justify-between gap-3 py-2.5">
            <div className="min-w-0">
              <p className="font-medium wrap-anywhere">{item.categoryName}</p>
              <p className="text-muted-foreground">
                {formatWeight(item.actualWeight)} × {formatPrice(item.unitPrice)}
              </p>
            </div>
            <p className="tabular-nums">{formatPrice(getItemFee(item.actualWeight, item.unitPrice))}</p>
          </li>
        ))}
        <li className="flex justify-between gap-3 py-2.5 text-base font-bold">
          Total <span className="tabular-nums">{formatPrice(request.finalFee)}</span>
        </li>
      </ul>
    </ActionDialog>
  );
}
