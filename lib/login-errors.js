// Text for /login?error=<code>. The code comes from lib/api.js, or from
// Better Auth when Google login fails.
export function getLoginErrorMessage(code) {
  switch (code) {
    case "session_ended":
      return "Your session has ended. Please log in again.";
    case "ACCOUNT_DEACTIVATED":
      return "Your account has been deactivated";
    case "account_not_linked":
      return "This email already has a BinGo account. Please log in with your email and password.";
    case "access_denied":
      return "Google login was cancelled";
    default:
      return "Google login did not work. Please try again.";
  }
}
