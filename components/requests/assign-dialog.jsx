"use client";

import { useEffect, useState } from "react";
import { SelectField } from "@/components/admin/select-field";
import { ActionDialog } from "@/components/requests/action-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { assignSchema } from "@/lib/request-schemas";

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
      schema={assignSchema}
      onSubmit={({ operatorId }) => onAssign(operatorId)}
      onClose={onClose}
    >
      {(errors) =>
        loadError ? (
          <p role="alert" className="text-destructive">
            {loadError}
          </p>
        ) : !operators ? (
          <Skeleton className="h-11" />
        ) : operators.length === 0 ? (
          <p>There is no other active operator. Add or activate one on the Operators page.</p>
        ) : (
          <SelectField
            name="operatorId"
            label="Operator"
            error={errors.operatorId?.[0]}
            options={[
              ["", "Choose an operator"],
              ...operators.map((operator) => [operator._id, `${operator.name} (${operator.phone})`]),
            ]}
          />
        )
      }
    </ActionDialog>
  );
}
