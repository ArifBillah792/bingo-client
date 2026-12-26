import { useEffect } from "react";
import { ErrorPage } from "@/components/error-page";
import { LinkButton } from "@/components/link-button";
import { Button } from "@/components/ui/button";
import { outlineButton, primaryButton } from "@/lib/button-states";

// The 500 page. Used by app/error.js and app/global-error.js.
export function ServerError({ error, retry }) {
  useEffect(() => {
    // For developers only. The user never sees the technical text.
    console.error(error);
  }, [error]);

  return (
    <ErrorPage
      code="500"
      title="Something broke down"
      text="The problem is on our side, not yours. Please try again in a moment."
    >
      {/* An error page cannot export metadata, so the title is set here */}
      <title>Something went wrong | BinGo</title>
      <Button size="lg" onClick={() => retry()} className={primaryButton}>
        Try again
      </Button>
      <LinkButton href="/" variant="outline" size="lg" className={outlineButton}>
        Go to home page
      </LinkButton>
    </ErrorPage>
  );
}
