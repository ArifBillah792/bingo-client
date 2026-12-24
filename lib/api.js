import { authClient } from "@/lib/auth-client";

// Calls a protected Express route from the browser.
// Example: const { data } = await apiFetch("/me");
export async function apiFetch(path, options = {}) {
  // The login cookie is exchanged for a JWT that lasts 15 minutes
  const { data } = await authClient.token();
  if (!data?.token) throw new Error("Please log in first");

  const response = await fetch(`/api/v1${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      Authorization: `Bearer ${data.token}`,
    },
  });

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.error?.message ?? "Something went wrong. Please try again.");
  }
  return body;
}
