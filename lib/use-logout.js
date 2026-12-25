import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveChat } from "@/lib/assistant";
import { authClient, callAuth } from "@/lib/auth-client";
import { showError, showSuccess } from "@/lib/toast";

// Shared by the dashboard logout button and the navbar profile menu
export function useLogout() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function logout() {
    setPending(true);
    try {
      await callAuth(authClient.signOut(), "Could not log you out. Please try again.");
      saveChat([]); // the next user of this tab must not see it
      showSuccess("You are logged out.");
      router.replace("/login");
      router.refresh(); // forget pages saved for the old user
    } catch (error) {
      showError(error);
      setPending(false);
    }
  }

  return { logout, pending };
}
