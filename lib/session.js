import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { dashboardPaths } from "@/lib/roles";

const apiUrl = process.env.API_URL ?? "http://localhost:5000";

// Runs on the server only. Asks Express who owns the login cookie.
// cache() means a layout and its page share one request.
export const getUser = cache(async () => {
  const cookieStore = await cookies();
  const response = await fetch(`${apiUrl}/api/auth/get-session`, {
    headers: { cookie: cookieStore.toString() },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Could not check the login session");

  const session = await response.json(); // null when logged out
  // A deactivated user counts as logged out
  return session?.user.isActive ? session.user : null;
});

// Protects a page or layout. Example: await requireRole("admin");
export async function requireRole(role) {
  const user = await getUser();
  if (!user) redirect("/login");
  if (user.role !== role) redirect("/access-denied");
  return user;
}

// For /login and /register: a logged-in user has no reason to be there
export async function redirectIfLoggedIn() {
  const user = await getUser();
  if (user) redirect(dashboardPaths[user.role]);
}
