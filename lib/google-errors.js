// Better Auth sends the browser back to /login?error=<code> when Google login fails
export function getGoogleErrorMessage(code) {
  switch (code) {
    case "account_not_linked":
      return "This email already has a BinGo account. Please log in with your email and password.";
    case "ACCOUNT_DEACTIVATED":
      return "Your account has been deactivated";
    case "access_denied":
      return "Google login was cancelled";
    default:
      return "Google login did not work. Please try again.";
  }
}
