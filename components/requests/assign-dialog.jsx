"use client";

import { useEffect, useState } from "react";
import { NativeSelect } from "@/components/admin/native-select";
import { ActionDialog } from "@/components/requests/action-dialog";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";

// Chooses an active operator. Used to approve a request and to change its operator.
// currentId: the operator who already has the request, so they are left out of the list.
export function AssignDialog({ title, description, submitLabel, currentId, onAssign, onClose }) {
  const [operators, setOperators] = useState(null); // null while loading
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    apiFetch("/admin/operators?status=active&sort=name&limit=100")
      .then(({ data }) => setOperators(data.filter((operator) => operator._id !== currentId)))
      .catch((error) => setLoadError(error.message));
  }, [currentId]);

  return (
    <ActionDialog
      title={title}
      description={description}
      submitLabel={submitLabel}
      disabled={!operators?.length}
      onSubmit={({ operatorId }) => {
        if (!operatorId) throw new Error("Choose an operator");
        return onAssign(operatorId);
      }}
      onClose={onClose}
    >
      {loadError ? (
        <p role="alert" className="text-destructive">
          {loadError}
        </p>
      ) : !operators ? (
        <Skeleton className="h-11" />
      ) : operators.length === 0 ? (
        <p>There is no other active operator. Add or activate one on the Operators page.</p>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="operatorId">Operator</Label>
          <NativeSelect
            id="operatorId"
            name="operatorId"
            options={[
              ["", "Choose an operator"],
              ...operators.map((operator) => [operator._id, `${operator.name} (${operator.phone})`]),
            ]}
          />
        </div>
      )}
    </ActionDialog>
  );
}
