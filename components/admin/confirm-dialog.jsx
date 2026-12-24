"use client";

import { useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

// Asks before a risky action. onConfirm does the work, and an error stays in the dialog.
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  closeLabel = "Cancel",
  onConfirm,
  onClose,
}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleConfirm() {
    setMessage(null);
    setPending(true);
    try {
      await onConfirm();
    } catch (error) {
      setMessage({ type: "error", text: error.message });
      setPending(false);
    }
  }

  return (
    <AlertDialog open onOpenChange={(open) => !open && !pending && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-lg break-words">{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <FormMessage message={message} />
        <AlertDialogFooter>
          <Button variant="outline" onClick={onClose} disabled={pending}>
            {closeLabel}
          </Button>
          <Button variant="destructive" onClick={handleConfirm} disabled={pending}>
            {pending ? "Please wait..." : confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
