"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { FormField } from "@/components/auth/form-field";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { authClient, callAuth } from "@/lib/auth-client";
import { loginSchema } from "@/lib/auth-schemas";
import { primaryButton } from "@/lib/button-states";
import { getLandingPath, withNext } from "@/lib/roles";
import { saveToast, showError } from "@/lib/toast";
import { cn } from "@/lib/utils";

export function LoginForm({ initialError, next }) {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);

  // For example "Your session has ended", from /login?error=...
  useEffect(() => {
    if (!initialError) return;
    showError(initialError);
    // Take the error out of the address, so a reload does not show it again
    window.history.replaceState(null, "", withNext("/login", next));
  }, [initialError, next]);

  async function handleSubmit(event) {
    event.preventDefault();

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = loginSchema.safeParse(values);
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    setPending(true);

    try {
      await callAuth(authClient.signIn.email(result.data), "Could not log you in. Please try again.");

      // Ask Express for the role, using the JWT
      const { data: user } = await apiFetch("/me");
      saveToast("You are logged in."); // the dashboard shows it
      router.replace(getLandingPath(user.role, next));
    } catch (error) {
      showError(error);
      setPending(false);
    }
  }

  // method="post" keeps the password out of the URL if the form is
  // submitted before JavaScript has loaded
  return (
    <form method="post" onSubmit={handleSubmit} noValidate className="space-y-5">
      <FormField
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        error={errors.email?.[0]}
      />
      <PasswordField autoComplete="current-password" error={errors.password?.[0]} />
      <Button type="submit" size="lg" className={cn(primaryButton, "h-12 w-full text-base")} disabled={pending}>
        {pending ? "Logging in..." : "Log in"}
      </Button>
    </form>
  );
}
