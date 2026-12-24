import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Log in" };

export default async function LoginPage() {
  await redirectIfLoggedIn();

  return (
    <>
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <p className="mt-2 mb-8 text-muted-foreground">Log in to manage your waste pickups.</p>

      <LoginForm />

      {/* Google login button goes here */}

      <p className="mt-8 text-center text-sm text-muted-foreground">
        New to BinGo?{" "}
        <Link href="/register" className="font-medium text-primary underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </>
  );
}
