import { redirect } from "next/navigation";
import { ErrorPage } from "@/components/error-page";
import { LinkButton } from "@/components/link-button";
import { outlineButton, primaryButton } from "@/lib/button-states";
import { dashboardPaths } from "@/lib/roles";
import { getUser } from "@/lib/session";

export const metadata = { title: "Access denied" };

// lib/session.js sends a user here who opens a page of another role
export default async function AccessDeniedPage() {
  const user = await getUser();
  if (!user) redirect("/unauthorized");

  return (
    <ErrorPage
      code="403"
      title="This stop is not on your route"
      text={`You are logged in as ${user.role === "customer" ? "a" : "an"} ${user.role}, and this account cannot open that page.`}
    >
      <LinkButton href={dashboardPaths[user.role]} size="lg" className={primaryButton}>
        Go to my dashboard
      </LinkButton>
      <LinkButton href="/" variant="outline" size="lg" className={outlineButton}>
        Go to home page
      </LinkButton>
    </ErrorPage>
  );
}
