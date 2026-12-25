"use client";

import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { showError } from "@/lib/toast";

// A small form in a dialog. onSubmit gets the form values. After an error the dialog stays open.
// schema (optional): checks the values first. Then children is a function that gets the errors,
// so each one can be shown under its field.
// A form that checks its own fields returns false from onSubmit when one is wrong.
export function ActionDialog({
  title,
  description,
  submitLabel,
  submitVariant,
  disabled = false,
  schema,
  onSubmit,
  onClose,
  children,
}) {
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    let values = Object.fromEntries(new FormData(event.currentTarget));
    if (schema) {
      const result = schema.safeParse(values);
      setErrors(result.success ? {} : z.flattenError(result.error).fieldErrors);
      if (!result.success) return;
      values = result.data;
    }

    setPending(true);
    try {
      const saved = await onSubmit(values);
      if (saved === false) setPending(false);
    } catch (error) {
      showError(error);
      setPending(false);
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && !pending && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="pr-8 text-xl">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {schema ? children(errors) : children}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={pending}>
              Close
            </Button>
            <Button type="submit" variant={submitVariant} disabled={disabled || pending}>
              {pending ? "Please wait..." : submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
