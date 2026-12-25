"use client";

import { useEffect, useState } from "react";
import { NativeSelect } from "@/components/admin/native-select";
import { TextareaField } from "@/components/admin/textarea-field";
import { FormField } from "@/components/auth/form-field";
import { ActionDialog } from "@/components/requests/action-dialog";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { formatWeight } from "@/lib/format";
import { sumWeights } from "@/lib/recycling";
import { actualWeightSchema } from "@/lib/request-schemas";

// Records how one category was sorted. item: { categoryId, categoryName, actualWeight }
export function RecyclingDialog({ item, onSave, onClose }) {
  const [centers, setCenters] = useState(null); // null while loading
  const [loadError, setLoadError] = useState(null);
  const [weights, setWeights] = useState({ recyclableWeight: "", nonRecyclableWeight: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    apiFetch("/operator/recycling/centers")
      .then(({ data }) => setCenters(data))
      .catch((error) => setLoadError(error.message));
  }, []);

  const total = sumWeights(Object.values(weights).map((weight) => Number(weight) || 0));

  function handleSubmit({ centerId, notes }) {
    const newErrors = {};
    const cleanWeights = {};
    for (const [name, text] of Object.entries(weights)) {
      const result = actualWeightSchema.safeParse(text);
      if (result.success) cleanWeights[name] = result.data;
      else newErrors[name] = result.error.issues[0].message;
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return false; // the errors are under the fields
    if (total !== item.actualWeight) {
      throw new Error(`The two weights together must be exactly ${formatWeight(item.actualWeight)}`);
    }

    // Empty optional fields are not sent
    return onSave({
      categoryId: item.categoryId,
      ...cleanWeights,
      ...(centerId && { centerId }),
      ...(notes.trim() && { notes: notes.trim() }),
    });
  }

  const weightField = (name, label) => (
    <FormField
      name={name}
      label={label}
      type="number"
      inputMode="decimal"
      min="0"
      step="0.01"
      value={weights[name]}
      onChange={(event) => setWeights({ ...weights, [name]: event.target.value })}
      error={errors[name]}
    />
  );

  return (
    <ActionDialog
      title={`Record ${item.categoryName}`}
      description={`${formatWeight(item.actualWeight)} was collected. Check the weights well: they cannot be changed later.`}
      submitLabel="Save as processed"
      disabled={!centers && !loadError}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      {weightField("recyclableWeight", "Recyclable weight in kg")}
      {weightField("nonRecyclableWeight", "Non-recyclable weight in kg")}
      <p className="flex justify-between gap-3 rounded-lg bg-muted p-3 font-medium">
        Together
        <span className="tabular-nums">
          {total} of {formatWeight(item.actualWeight)}
        </span>
      </p>
      <div className="space-y-2">
        <Label htmlFor="centerId">Recycling center (optional)</Label>
        {loadError ? (
          <p role="alert" className="text-destructive">
            {loadError}
          </p>
        ) : !centers ? (
          <Skeleton className="h-11" />
        ) : (
          <NativeSelect
            id="centerId"
            name="centerId"
            options={[["", "No recycling center"], ...centers.map(({ _id, name }) => [_id, name])]}
          />
        )}
      </div>
      <TextareaField name="notes" label="Notes (optional)" maxLength={500} />
    </ActionDialog>
  );
}
