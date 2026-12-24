import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

// No baseURL needed: Next.js forwards /api/* to Express, so the browser
// calls its own domain. jwtClient adds authClient.token().
export const authClient = createAuthClient({
  plugins: [jwtClient()],
});
