"use client";

import { useState } from "react";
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

// A small form in a dialog. onSubmit gets the form values, and an error stays in the dialog.
export function ActionDialog({
  title,
  description,
  submitLabel,
  submitVariant,
  disabled = false,
  onSubmit,
  onClose,
  children,
}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setMessage(null);
    setPending(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setMessage({ type: "error", text: error.message });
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
          {children}
          {/* Near the button, so it is visible in a long form too */}
          <FormMessage message={message} />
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
