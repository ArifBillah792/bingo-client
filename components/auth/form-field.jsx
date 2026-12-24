import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Label + input + error text. Other props (type, placeholder...) go to the input.
export function FormField({ name, label, error, ...inputProps }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
