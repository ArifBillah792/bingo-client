import { NativeSelect } from "@/components/admin/native-select";
import { Label } from "@/components/ui/label";

// Like FormField, but for a select. options: [[value, label], ...]
export function SelectField({ name, label, error, ...selectProps }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <NativeSelect
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...selectProps}
      />
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
