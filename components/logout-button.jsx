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
    <div>
      <Button variant="outline" size="lg" onClick={handleLogout} disabled={pending}>
        <LogOut />
        {pending ? "Logging out..." : "Log out"}
      </Button>
      {failed && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          Could not log you out. Please try again.
        </p>
      )}
    </div>
  );
}
