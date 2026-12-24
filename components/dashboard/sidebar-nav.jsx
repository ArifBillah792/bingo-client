"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardLinks } from "@/lib/dashboard-links";
import { cn } from "@/lib/utils";

// onNavigate is used by the mobile menu to close itself after a click
export function SidebarNav({ role, onNavigate }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard" className="space-y-1">
      {dashboardLinks[role].map(({ href, label, icon: Icon }) => {
        // A details page also marks its list. "/dashboard" is the start of every
        // customer page, so that link must match exactly.
        const isCurrent =
          pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
              isCurrent ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            )}
          >
            <Icon className="size-5" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
