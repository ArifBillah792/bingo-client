import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Like FormField, but for longer text
export function TextareaField({ name, label, error, ...textareaProps }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Textarea
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...textareaProps}
      />
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
