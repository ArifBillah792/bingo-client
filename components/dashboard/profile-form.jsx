"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { ImageField } from "@/components/admin/image-field";
import { FormField } from "@/components/auth/form-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { apiFetch } from "@/lib/api";
import { profileSchema } from "@/lib/request-schemas";
import { showError, showSuccess } from "@/lib/toast";
import { useCurrentUser } from "@/lib/use-current-user";

export function ProfileForm({ user }) {
  const router = useRouter();
  const { refetch } = useCurrentUser();
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const result = profileSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    setSaving(true);

    const { image, ...values } = result.data;
    // A Google photo is not on our image host, so send only a photo that is new
    if (image && image !== user.image) values.image = image;

    try {
      await apiFetch("/me", { method: "PATCH", body: JSON.stringify(values) });
      showSuccess("Your profile was saved.");
      router.refresh(); // the top bar shows the new name and photo
      refetch(); // so does the menu on the public pages
    } catch (error) {
      showError(error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Profile</h1>
      <Card className="mt-6 max-w-2xl">
        <CardContent className="py-2">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <ImageField
              name="image"
              label="Photo (optional)"
              defaultValue={user.image ?? ""}
              onUploading={setUploading}
            />
            <FormField
              name="name"
              label="Full name"
              autoComplete="name"
              defaultValue={user.name}
              error={errors.name?.[0]}
            />
            <FormField
              name="phone"
              label="Phone number"
              type="tel"
              autoComplete="tel"
              placeholder="01712345678"
              defaultValue={user.phone ?? ""}
              error={errors.phone?.[0]}
            />
            <div className="space-y-1 text-sm">
              <p className="font-medium">Email</p>
              <p className="wrap-anywhere text-muted-foreground">{user.email} (cannot be changed)</p>
            </div>
            <Button type="submit" disabled={saving || uploading}>
              {saving ? "Saving..." : uploading ? "Uploading photo..." : "Save changes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
