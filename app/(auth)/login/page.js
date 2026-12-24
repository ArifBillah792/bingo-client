import Link from "next/link";
import { GoogleButton } from "@/components/auth/google-button";
import { LoginForm } from "@/components/auth/login-form";
import { getLoginErrorMessage } from "@/lib/login-errors";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  // Google login also returns here, and this sends the user to the right dashboard
  await redirectIfLoggedIn();

  // The URL is /login?error=some_code after a failed Google login or an ended session
  const { error } = await searchParams;

  return (
    <>
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <p className="mt-2 mb-8 text-muted-foreground">Log in to manage your waste pickups.</p>

      <LoginForm initialError={error && getLoginErrorMessage(error)} />

      <div className="my-6 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
      <GoogleButton />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        New to BinGo?{" "}
        <Link href="/register" className="font-medium text-primary underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </>
  );
}
