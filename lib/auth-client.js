import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

// No baseURL needed: Next.js forwards /api/* to Express, so the browser
// calls its own domain. jwtClient adds authClient.token().
export const authClient = createAuthClient({
  plugins: [jwtClient()],
});

// Waits for a Better Auth call and turns every problem into an error with a clear text.
// Example: await callAuth(authClient.signOut(), "Could not log you out. Please try again.");
export async function callAuth(call, failText) {
  // Without internet the call itself breaks, with a technical text
  const { data, error } = await call.catch(() => ({ error: {} }));
  if (!error) return data;

  // Only a 4xx answer explains what the user can do, like "Invalid email or password"
  const isExplained = error.status >= 400 && error.status < 500 && error.message;
  throw new Error(isExplained ? error.message : failText);
}
