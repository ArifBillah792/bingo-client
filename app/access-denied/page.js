import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { dashboardPaths } from "@/lib/roles";
import { getUser } from "@/lib/session";

export const metadata = { title: "Access denied" };

export default async function AccessDeniedPage() {
  const user = await getUser();

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-accent text-accent-foreground">
        <ShieldAlert className="size-8" />
      </span>
      <h1 className="mt-6 text-3xl font-bold">Access denied</h1>
      <p className="mt-2 max-w-sm text-muted-foreground">
        Your account does not have permission to open that page.
      </p>
      <Link
        href={user ? dashboardPaths[user.role] : "/login"}
        className={buttonVariants({ size: "lg", className: "mt-6" })}
      >
        {user ? "Go to my dashboard" : "Log in"}
      </Link>
    </main>
  );
}
