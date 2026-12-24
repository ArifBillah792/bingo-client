import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

// Shared by the dashboard logout button and the navbar profile menu
export function useLogout() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function logout() {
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

  return { logout, pending, failed };
}
