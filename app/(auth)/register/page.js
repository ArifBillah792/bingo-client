import Link from "next/link";
import { GoogleButton } from "@/components/auth/google-button";
import { RegisterForm } from "@/components/auth/register-form";
import { withNext } from "@/lib/roles";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Create account" };

export default async function RegisterPage({ searchParams }) {
  const { next } = await searchParams; // the page to open after sign-up
  await redirectIfLoggedIn(next);

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Create your account</h1>
      <p className="mt-2 mb-8 text-muted-foreground">Sign up to request your first pickup.</p>

      <RegisterForm next={next} />

      <div className="my-6 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
      <GoogleButton next={next} />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={withNext("/login", next)}
          className="rounded-sm font-medium text-primary underline underline-offset-4 outline-none transition-calm hover:text-primary-hover focus-visible:ring-3 focus-visible:ring-ring"
        >
          Log in
        </Link>
      </p>
    </>
  );
}
