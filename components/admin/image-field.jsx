"use client";

import { useState } from "react";
import Image from "next/image";
import { ImagePlus, LoaderCircle } from "lucide-react";
import { Label } from "@/components/ui/label";
import { uploadImage } from "@/lib/upload-image";

// Uploads the image as soon as it is chosen. The form gets only the image URL,
// through the hidden input. onUploading tells the form to wait before saving.
// onChange (optional) also gives the URL to a form that keeps its values in state.
// canRemove shows a button to take an optional image away again.
export function ImageField({
  name,
  label,
  defaultValue = "",
  error,
  onUploading,
  onChange,
  canRemove = false,
}) {
  const [url, setUrl] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  function changeUrl(newUrl) {
    setUrl(newUrl);
    onChange?.(newUrl);
  }

  async function handleChange(event) {
    const file = event.target.files[0];
    event.target.value = ""; // lets the user choose the same file again
    if (!file) return;

    setUploadError(null);
    setUploading(true);
    onUploading(true);
    try {
      changeUrl(await uploadImage(file));
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
      onUploading(false);
    }
  }

  const problem = uploadError ?? (url ? null : error);

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <div className="flex items-center gap-4">
        <div className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-lg border bg-muted text-muted-foreground">
          {uploading ? (
            <LoaderCircle className="animate-spin" />
          ) : url ? (
            // unoptimized: a Google photo comes from another host than ImgBB
            <Image src={url} alt="Chosen image" fill unoptimized className="object-cover" />
          ) : (
            <ImagePlus />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <input
            id={name}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChange}
            disabled={uploading}
            aria-invalid={Boolean(problem)}
            aria-describedby={`${name}-help`}
            className="w-full text-sm file:mr-3 file:h-9 file:cursor-pointer file:rounded-lg file:border-0 file:bg-secondary file:px-3 file:font-medium"
          />
          <p id={`${name}-help`} role="status" className="text-xs text-muted-foreground">
            {uploading ? "Uploading image..." : "JPG, PNG or WebP, up to 5 MB"}
          </p>
          {canRemove && url && !uploading && (
            <button
              type="button"
              onClick={() => changeUrl("")}
              className="text-sm font-medium text-destructive hover:underline"
            >
              Remove image
            </button>
          )}
        </div>
      </div>
      <input type="hidden" name={name} value={url} />
      {problem && (
        <p role="alert" className="text-sm text-destructive">
          {problem}
        </p>
      )}
    </div>
  );
}
