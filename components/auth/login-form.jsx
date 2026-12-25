"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { FormField } from "@/components/auth/form-field";
import { FormMessage } from "@/components/auth/form-message";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { loginSchema } from "@/lib/auth-schemas";
import { primaryButton } from "@/lib/button-states";
import { getLandingPath } from "@/lib/roles";
import { cn } from "@/lib/utils";

export function LoginForm({ initialError, next }) {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(
    initialError ? { type: "error", text: initialError } : null
  );
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = loginSchema.safeParse(values);
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    setPending(true);

    try {
      const { error } = await authClient.signIn.email(result.data);
      if (error) throw new Error(error.message || "Could not log you in. Please try again.");

      // Ask Express for the role, using the JWT
      const { data: user } = await apiFetch("/me");
      setMessage({ type: "success", text: "Logged in. Opening your page..." });
      router.replace(getLandingPath(user.role, next));
    } catch (error) {
      setMessage({ type: "error", text: error.message });
      setPending(false);
    }
  }

  // method="post" keeps the password out of the URL if the form is
  // submitted before JavaScript has loaded
  return (
    <form method="post" onSubmit={handleSubmit} noValidate className="space-y-5">
      <FormMessage message={message} />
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
