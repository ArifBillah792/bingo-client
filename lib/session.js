import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { apiUrl } from "@/lib/api-url";
import { getLandingPath, withNext } from "@/lib/roles";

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
  if (!user) {
    // proxy.js saves the opened path in this header. After login the user returns there.
    const path = (await headers()).get("x-path") ?? undefined;
    redirect(withNext("/login", path));
  }
  if (user.role !== role) redirect("/access-denied");
  return user;
}

// For /login and /register: a logged-in user has no reason to be there
export async function redirectIfLoggedIn(next) {
  // If Express cannot answer, still show the form
  const user = await getUser().catch(() => null);
  if (user) redirect(getLandingPath(user.role, next));
}
