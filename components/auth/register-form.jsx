"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { FormField } from "@/components/auth/form-field";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { authClient, callAuth } from "@/lib/auth-client";
import { registerSchema } from "@/lib/auth-schemas";
import { primaryButton } from "@/lib/button-states";
import { getLandingPath } from "@/lib/roles";
import { saveToast, showError } from "@/lib/toast";
import { cn } from "@/lib/utils";

export function RegisterForm({ next }) {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = registerSchema.safeParse(values);
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    setPending(true);

    try {
      // Better Auth also logs the new user in
      await callAuth(
        authClient.signUp.email(result.data),
        "Could not create your account. Please try again."
      );

      saveToast("Your account was created. Welcome to BinGo!"); // the dashboard shows it
      // Public sign-up always creates a customer
      router.replace(getLandingPath("customer", next));
    } catch (error) {
      showError(error);
      setPending(false);
    }
  }

  // method="post" keeps the password out of the URL if the form is
  // submitted before JavaScript has loaded
  return (
    <form method="post" onSubmit={handleSubmit} noValidate className="space-y-5">
      <FormField name="name" label="Full name" autoComplete="name" error={errors.name?.[0]} />
      <FormField
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        error={errors.email?.[0]}
      />
      <FormField
        name="phone"
        label="Phone number"
        type="tel"
        autoComplete="tel"
        placeholder="01712345678"
        error={errors.phone?.[0]}
      />
      <PasswordField
        autoComplete="new-password"
        placeholder="At least 8 characters"
        error={errors.password?.[0]}
      />
      <Button type="submit" size="lg" className={cn(primaryButton, "h-12 w-full text-base")} disabled={pending}>
        {pending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
