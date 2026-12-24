import { authClient } from "@/lib/auth-client";

// Who is logged in, for public pages. The browser asks after the page has opened,
// so a slow or broken API never blocks a public page.
// This only decides what to show. Protected pages check the user on the server.
export function useCurrentUser() {
  const { data: session, isPending, refetch } = authClient.useSession();
  return {
    user: session?.user.isActive ? session.user : null,
    loading: isPending,
    refetch,
  };
}
