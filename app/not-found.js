import { ErrorPage } from "@/components/error-page";
import { LinkButton } from "@/components/link-button";
import { outlineButton, primaryButton } from "@/lib/button-states";

export const metadata = { title: "Page not found" };

// Next.js shows this for every unknown URL, and when a page calls notFound()
export default function NotFound() {
  return (
    <ErrorPage
      code="404"
      title="This road goes nowhere"
      text="We could not find the page you opened. The address may be wrong, or the page was moved."
    >
      <LinkButton href="/" size="lg" className={primaryButton}>
        Go to home page
      </LinkButton>
      {/* /login sends a logged-in user to their own dashboard */}
      <LinkButton href="/login" prefetch={false} variant="outline" size="lg" className={outlineButton}>
        Go to my dashboard
      </LinkButton>
    </ErrorPage>
  );
}
