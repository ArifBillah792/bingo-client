import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

// message is null or { type: "success" | "error", text }
export function FormMessage({ message }) {
  if (!message) return null;

  const isError = message.type === "error";
  const Icon = isError ? CircleAlert : CircleCheck;

  return (
    <div
      role={isError ? "alert" : "status"}
      className={cn(
        "flex gap-2 rounded-lg border p-3 text-sm",
        isError
          ? "border-destructive/30 bg-destructive/5 text-destructive"
          : "border-primary/30 bg-primary/5 text-primary"
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" />
      <p>{message.text}</p>
    </div>
  );
}
