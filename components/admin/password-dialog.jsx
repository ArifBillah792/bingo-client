"use client";

import { PasswordField } from "@/components/auth/password-field";
import { ActionDialog } from "@/components/requests/action-dialog";
import { newPasswordSchema } from "@/lib/admin-schemas";
import { apiFetch } from "@/lib/api";

// An admin gives an operator a new temporary password. The old one is never shown.
export function PasswordDialog({ item, onSaved, onClose }) {
  async function handleSubmit(values) {
    const result = newPasswordSchema.safeParse(values);
    if (!result.success) throw new Error(result.error.issues[0].message);

    await apiFetch(`/admin/operators/${item._id}/password`, {
      method: "PATCH",
      body: JSON.stringify({ password: result.data.password }),
    });
    onSaved(`${item.name} has a new password. Send it to them in a safe way.`);
  }

  return (
    <ActionDialog
      title={`Set a new password for ${item.name}?`}
      description="The old password stops working and the operator is logged out everywhere. This cannot be undone."
      submitLabel="Set new password"
      submitVariant="destructive"
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <PasswordField
        label="New temporary password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
      />
      <PasswordField name="repeat" label="Write it again" autoComplete="new-password" />
    </ActionDialog>
  );
}
