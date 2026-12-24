"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleLogout() {
    setPending(true);
    setFailed(false);
    try {
      const { error } = await authClient.signOut();
      if (error) throw error;
      router.replace("/login");
      router.refresh(); // forget pages saved for the old user
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <div className="relative">
      <Button variant="outline" onClick={handleLogout} disabled={pending}>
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
