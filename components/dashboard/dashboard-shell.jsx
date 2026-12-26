import Link from "next/link";
import { MobileMenu } from "@/components/dashboard/mobile-menu";
import { NotificationBell } from "@/components/dashboard/notification-bell";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { Logo } from "@/components/logo";
import { LogoutButton } from "@/components/logout-button";
import { SavedToast } from "@/components/saved-toast";
import { UserAvatar } from "@/components/user-avatar";

// Frame of all three dashboards: sidebar, top bar and page content.
// The role decides which links are shown.
export function DashboardShell({ user, children }) {
  return (
    <div className="flex flex-1">
      <SavedToast />
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r bg-card p-4 lg:flex">
        <Link href="/" className="px-3 pt-1">
          <Logo />
        </Link>
        <SidebarNav role={user.role} />
      </aside>

      {/* min-w-0 lets the content shrink instead of making the page scroll sideways */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-card px-4 sm:px-6">
          <MobileMenu role={user.role} />
          <div className="ml-auto min-w-0 text-right">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
          </div>
          <UserAvatar user={user} />
          <NotificationBell />
          <LogoutButton />
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
