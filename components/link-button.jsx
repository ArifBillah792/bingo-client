import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// A link that looks like a button. cn() lets className replace a button style.
export function LinkButton({ variant, size, className, ...props }) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
