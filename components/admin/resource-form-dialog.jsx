"use client";

import { useState } from "react";
import { z } from "zod";
import { NativeSelect } from "@/components/admin/native-select";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { apiFetch } from "@/lib/api";

const statusOptions = [
  ["true", "Active"],
  ["false", "Inactive"],
];

// One form dialog for create and edit. With an item it edits, without one it creates.
export function ResourceFormDialog({ resource, item, onClose, onSaved }) {
  const { path, singular, schema, editSchema, editText, Fields } = resource;
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);

    // Editing has no status field. Status changes from the table, which asks first.
    const formSchema = item ? (editSchema ?? schema.omit({ isActive: true })) : schema;
    const result = formSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    setSaving(true);

    try {
      await apiFetch(item ? `${path}/${item._id}` : path, {
        method: item ? "PATCH" : "POST",
        body: JSON.stringify(result.data),
      });
      onSaved(`${result.data.name} was ${item ? "updated" : "created"}.`);
    } catch (error) {
      setMessage({ type: "error", text: error.message });
      setSaving(false);
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {item ? "Edit" : "Add"} {singular}
          </DialogTitle>
          <DialogDescription>
            {item
              ? (editText ?? "Old requests keep the details they were made with.")
              : "All fields are required."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormMessage message={message} />
          <Fields item={item} errors={errors} onUploading={setUploading} />
          {!item && (
            <div className="space-y-2">
              <Label htmlFor="isActive">Status</Label>
              <NativeSelect id="isActive" name="isActive" options={statusOptions} />
            </div>
          )}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving || uploading}>
              {saving ? "Saving..." : uploading ? "Uploading image..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
