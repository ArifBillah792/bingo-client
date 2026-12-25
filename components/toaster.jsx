"use client";

import { CircleAlert, Check, X } from "lucide-react";
import { Toaster as Sonner } from "sonner";

// The place where toasts appear, in our colors. It is in the root layout, which stays when
// the page changes, so a toast survives a redirect. Show one with lib/toast.js.
// Sonner reads new toasts to screen readers and does not move them with reduced motion.
export function Toaster() {
  return (
    <Sonner
      position="top-right"
      // Over the top bar, so the buttons of the page below it stay free, like "Add category".
      // Under 600 px a toast is as wide as the screen, so it is in the center.
      offset={{ top: "0.5rem", right: "1rem" }}
      mobileOffset={{ top: "0.5rem", left: "0.75rem", right: "0.75rem" }}
      duration={4000}
      closeButton
      containerAriaLabel="Messages"
      icons={{
        success: <Check className="size-5" strokeWidth={3} />,
        error: <CircleAlert className="size-5" />,
        close: <X className="size-5" />,
      }}
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: "Close message",
        classNames: {
          toast: "flex w-full items-center gap-3 rounded-2xl border-2 p-2.5 font-sans shadow-lg",
          success: "border-primary bg-primary text-primary-foreground [&_[data-icon]]:bg-accent [&_[data-icon]]:text-accent-foreground",
          error: "border-destructive bg-card text-card-foreground [&_[data-icon]]:bg-destructive [&_[data-icon]]:text-white",
          icon: "grid size-9 shrink-0 place-items-center rounded-full",
          content: "min-w-0 flex-1 py-1",
          title: "text-base leading-snug font-medium wrap-anywhere",
          // It comes first in the HTML, and order-last moves it to the right
          closeButton:
            "order-last grid size-10 shrink-0 place-items-center rounded-full outline-none transition-calm hover:bg-current/15 focus-visible:ring-3 focus-visible:ring-current",
        },
      }}
    />
  );
}
