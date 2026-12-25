import Link from "next/link";
import { GoogleButton } from "@/components/auth/google-button";
import { LoginForm } from "@/components/auth/login-form";
import { getLoginErrorMessage } from "@/lib/login-errors";
import { withNext } from "@/lib/roles";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  // error: a code, after a failed Google login or an ended session
  // next: the page to open after login
  const { error, next } = await searchParams;

  // Google login also returns here, and this sends the user to the right page
  await redirectIfLoggedIn(next);

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Welcome back</h1>
      <p className="mt-2 mb-8 text-muted-foreground">Log in to manage your waste pickups.</p>

      <LoginForm initialError={error && getLoginErrorMessage(error)} next={next} />

      <div className="my-6 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
      <GoogleButton next={next} />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        New to BinGo?{" "}
        <Link
          href={withNext("/register", next)}
          className="rounded-sm font-medium text-primary underline underline-offset-4 outline-none transition-calm hover:text-primary-hover focus-visible:ring-3 focus-visible:ring-ring"
        >
          Create an account
        </Link>
      </p>
    </>
  );
}
