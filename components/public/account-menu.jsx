"use client";

import Link from "next/link";
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { dashboardPaths, profilePaths } from "@/lib/roles";
import { useLogout } from "@/lib/use-logout";

const itemClass = "tone-yellow h-10 cursor-pointer gap-2 px-2 transition-calm focus:bg-tone-soft active:bg-tone";

export function AccountMenu({ user }) {
  const { logout, pending, failed } = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" aria-label="Account menu" className="tone-yellow gap-2 px-1.5 transition-calm hover:bg-tone-soft focus-visible:ring-ring aria-expanded:bg-tone-soft" />}
      >
        <span className="grid size-8 place-items-center rounded-full bg-primary font-bold text-primary-foreground uppercase">
          {user.name.charAt(0)}
        </span>
        <span className="hidden max-w-32 truncate sm:inline">{user.name}</span>
        <ChevronDown />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <div className="px-2 py-2">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          <p className="mt-1 text-xs text-muted-foreground capitalize">{user.role} account</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem className={itemClass} render={<Link href={dashboardPaths[user.role]} />}>
          <LayoutDashboard /> Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem className={itemClass} render={<Link href={profilePaths[user.role]} />}>
          <UserRound /> Profile
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {/* The menu stays open, so an error message can be seen */}
        <DropdownMenuItem className={itemClass} onClick={logout} disabled={pending} closeOnClick={false}>
          <LogOut /> {pending ? "Logging out..." : "Logout"}
        </DropdownMenuItem>
        {failed && (
          <p role="alert" className="px-2 py-1.5 text-sm text-destructive">
            Could not log you out. Please try again.
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
