"use client";

import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/lib/use-logout";

export function LogoutButton() {
  const { logout, pending } = useLogout();

  return (
    <Button variant="outline" onClick={logout} disabled={pending}>
      <LogOut />
      {/* On phones only the icon is visible, but screen readers get the text */}
      <span className="sr-only sm:not-sr-only">{pending ? "Logging out..." : "Log out"}</span>
    </Button>
  );
}
