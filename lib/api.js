import { authClient } from "@/lib/auth-client";

const noAnswer = "Could not reach the server. Please try again.";

// Opens the login page, which shows a message for this code
function goToLogin(code) {
  // A full page load, because this file is not a component and has no router
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`/login?error=${code}`);
  // This page is closing. A promise that never ends stops the caller here,
  // so the same message is not also shown on the old page.
  return new Promise(() => {});
}

// The server puts the name of the field before a validation message: "phone: Enter a number".
// A user does not need that name, or the standard texts of Zod.
function getErrorText({ code, message }) {
  if (code !== "VALIDATION_ERROR") return message;
  const text = message.replace(/^[\w.]+: /, "");
  const isTechnical = /^(Invalid (input|option|id)|Too (small|big)|Unrecognized)/.test(text);
  return isTechnical ? "Something in the form is not right. Please check it and try again." : text;
}

// Exchanges the login cookie for a new JWT that lasts 15 minutes
async function getToken() {
  const { data, error } = await authClient.token().catch(() => ({ error: {} }));
  if (data?.token) return data.token;

  // Only 401 means that the login session has ended
  if (error?.status === 401) return goToLogin("session_ended");
  // The server is restarting or the internet is down. The user is still logged in.
  throw new Error(noAnswer);
}

// Calls a protected Express route from the browser.
// Example: const { data } = await apiFetch("/me");
export async function apiFetch(path, options = {}) {
  const send = async () => {
    const token = await getToken();
    return fetch(`/api/v1${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
        Authorization: `Bearer ${token}`,
      },
    }).catch(() => {
      throw new Error(noAnswer); // the text of the browser is technical, like "Failed to fetch"
    });
  };

  let response = await send();
  // 401 means Express did not accept the JWT, for example because it expired.
  // It stopped before doing any work, so sending once more with a new JWT is safe.
  if (response.status === 401) response = await send();

  const body = await response.json().catch(() => null);
  if (response.ok) return body;

  if (response.status === 401) return goToLogin("session_ended");
  if (body?.error?.code === "ACCOUNT_DEACTIVATED") return goToLogin("ACCOUNT_DEACTIVATED");
  // Express always explains an error. Without that, the answer did not come from Express.
  throw new Error(body?.error?.message ? getErrorText(body.error) : noAnswer);
}
