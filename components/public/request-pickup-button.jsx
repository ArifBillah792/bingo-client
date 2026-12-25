"use client";

import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { primaryButton } from "@/lib/button-states";
import { dashboardPaths, requestPickupPath } from "@/lib/roles";
import { useCurrentUser } from "@/lib/use-current-user";
import { cn } from "@/lib/utils";

// Used for every "Request pickup" on the site.
// Customer:  opens the request page.
// Logged out: the request page sends them to /login, and they return after login.
// Admin and operator: they cannot request pickups, so they get their dashboard.
export function RequestPickupButton({ label = "Request pickup", variant, className }) {
  const { user } = useCurrentUser();
  const isStaff = user && user.role !== "customer";

  return (
    <LinkButton
      href={isStaff ? dashboardPaths[user.role] : requestPickupPath}
      // Do not load it early: the answer changes after login
      prefetch={false}
      variant={variant}
      size="lg"
      className={cn(primaryButton, className)}
    >
      {isStaff ? "Go to dashboard" : label}
      <ArrowRight />
    </LinkButton>
  );
}
