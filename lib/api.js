import { authClient } from "@/lib/auth-client";

// Opens the login page, which shows a message for this code
function goToLogin(code, message) {
  // A full page load, because this file is not a component and has no router
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`/login?error=${code}`);
  throw new Error(message);
}

// Exchanges the login cookie for a new JWT that lasts 15 minutes
async function getToken() {
  const { data, error } = await authClient.token();
  if (data?.token) return data.token;

  // Only 401 means that the login session has ended
  if (error?.status === 401) {
    goToLogin("session_ended", "Your session has ended. Please log in again.");
  }
  // The server is restarting or the internet is down. The user is still logged in.
  throw new Error("Could not reach the server. Please try again.");
}

// Calls a protected Express route from the browser.
// Example: const { data } = await apiFetch("/me");
export async function apiFetch(path, options = {}) {
  const send = async () =>
    fetch(`/api/v1${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
        Authorization: `Bearer ${await getToken()}`,
      },
    });

  let response = await send();
  // 401 means Express did not accept the JWT, for example because it expired.
  // It stopped before doing any work, so sending once more with a new JWT is safe.
  if (response.status === 401) response = await send();

  const body = await response.json().catch(() => null);
  if (response.ok) return body;

  const { code, message } = body?.error ?? {};
  if (response.status === 401) {
    goToLogin("session_ended", "Your session has ended. Please log in again.");
  }
  if (code === "ACCOUNT_DEACTIVATED") goToLogin(code, message);
  throw new Error(message ?? "Something went wrong. Please try again.");
}
