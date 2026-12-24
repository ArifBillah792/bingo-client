"use client";

import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/lib/use-logout";

export function LogoutButton() {
  const { logout, pending, failed } = useLogout();

  return (
    <div className="relative">
      <Button variant="outline" onClick={logout} disabled={pending}>
        <LogOut />
        {/* On phones only the icon is visible, but screen readers get the text */}
        <span className="sr-only sm:not-sr-only">{pending ? "Logging out..." : "Log out"}</span>
      </Button>
      {failed && (
        <p role="alert" className="absolute top-full right-0 z-10 mt-2 w-56 rounded-lg border bg-card p-3 text-sm text-destructive">
          Could not log you out. Please try again.
        </p>
      )}
    </div>
  );
}
