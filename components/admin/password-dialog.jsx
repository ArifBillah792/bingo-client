"use client";

import { PasswordField } from "@/components/auth/password-field";
import { ActionDialog } from "@/components/requests/action-dialog";
import { newPasswordSchema } from "@/lib/admin-schemas";
import { apiFetch } from "@/lib/api";

// An admin gives an operator a new temporary password. The old one is never shown.
export function PasswordDialog({ item, onSaved, onClose }) {
  async function handleSubmit({ password }) {
    await apiFetch(`/admin/operators/${item._id}/password`, {
      method: "PATCH",
      body: JSON.stringify({ password }),
    });
    onSaved(`${item.name} has a new password. Send it to them in a safe way.`);
  }

  return (
    <ActionDialog
      title={`Set a new password for ${item.name}?`}
      description="The old password stops working and the operator is logged out everywhere. This cannot be undone."
      submitLabel="Set new password"
      submitVariant="destructive"
      schema={newPasswordSchema}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      {(errors) => (
        <>
          <PasswordField
            label="New temporary password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            error={errors.password?.[0]}
          />
          <PasswordField
            name="repeat"
            label="Write it again"
            autoComplete="new-password"
            error={errors.repeat?.[0]}
          />
        </>
      )}
    </ActionDialog>
  );
}
