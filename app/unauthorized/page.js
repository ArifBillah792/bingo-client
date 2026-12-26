import { ErrorPage } from "@/components/error-page";
import { LinkButton } from "@/components/link-button";
import { outlineButton, primaryButton } from "@/lib/button-states";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Please log in" };

// For visitors without a login. Dashboards send them straight to /login, as the PDF asks,
// and /access-denied sends them here.
export default async function UnauthorizedPage() {
  await redirectIfLoggedIn();

  return (
    <ErrorPage
      code="401"
      title="Please log in first"
      text="This page is only for people with a BinGo account. Log in, or create an account in a minute."
    >
      <LinkButton href="/login" size="lg" className={primaryButton}>
        Log in
      </LinkButton>
      <LinkButton href="/register" variant="outline" size="lg" className={outlineButton}>
        Create an account
      </LinkButton>
    </ErrorPage>
  );
}
