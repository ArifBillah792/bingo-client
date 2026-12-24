"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { CloudOff, PackageOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

function Frame({ icon: Icon, children, ...props }) {
  return (
    <div {...props} className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-12 text-center text-card-foreground">
      <Icon className="size-10 text-primary" />
      {children}
    </div>
  );
}

// Shown when the API failed. Only this part of the page is affected.
export function LoadError({ what }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Frame icon={CloudOff} role="alert">
      <p className="mt-4 text-lg font-medium">We could not load the {what}</p>
      <p className="mt-1 text-muted-foreground">Check your connection and try again.</p>
      <Button
        className="mt-5"
        disabled={pending}
        // refresh() asks the server for this page again without a full reload
        onClick={() => startTransition(() => router.refresh())}
      >
        {pending ? "Trying..." : "Try again"}
      </Button>
    </Frame>
  );
}

// Shown when the API worked but there is nothing to list
export function EmptyState({ title, text }) {
  return (
    <Frame icon={PackageOpen}>
      <p className="mt-4 text-lg font-medium">{title}</p>
      <p className="mt-1 text-muted-foreground">{text}</p>
    </Frame>
  );
}
