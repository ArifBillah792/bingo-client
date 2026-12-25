"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { Logo } from "@/components/logo";
import { AccountMenu } from "@/components/public/account-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { outlineButton, primaryButton } from "@/lib/button-states";
import { dashboardPaths } from "@/lib/roles";
import { publicLinks } from "@/lib/site";
import { useCurrentUser } from "@/lib/use-current-user";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { user, loading } = useCurrentUser();

  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="mx-auto flex h-18 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" aria-label="BinGo home" className="mr-auto rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <NavLinks className="h-10 px-3" />
        </nav>

        <div className="flex items-center gap-2 lg:ml-6">
          {loading ? (
            <Skeleton className="h-10 w-24 lg:w-44" />
          ) : user ? (
            <>
              <LinkButton
                href={dashboardPaths[user.role]}
                variant="outline"
                className={cn(outlineButton, "hidden lg:inline-flex")}
              >
                Dashboard
              </LinkButton>
              <AccountMenu user={user} />
            </>
          ) : (
            <>
              <LinkButton href="/login" variant="outline" className={cn(outlineButton, "hidden sm:inline-flex")}>
                Log in
              </LinkButton>
              <LinkButton href="/register" className={primaryButton}>Register</LinkButton>
            </>
          )}
        </div>

        <MobileMenu user={user} />
      </div>
    </header>
  );
}

function NavLinks({ className, onNavigate }) {
  const pathname = usePathname();

  return publicLinks.map(({ href, label }) => {
    const isCurrent = pathname === href;
    return (
      <Link
        key={href}
        href={href}
        onClick={onNavigate}
        aria-current={isCurrent ? "page" : undefined}
        className={cn(
          "tone-yellow flex items-center rounded-lg font-medium outline-none transition-calm focus-visible:ring-3 focus-visible:ring-ring active:bg-tone",
          isCurrent ? "bg-accent text-accent-foreground" : "hover:bg-tone/40",
          className
        )}
      >
        {label}
      </Link>
    );
  });
}

// The same links in a panel that slides in on phones and tablets
function MobileMenu({ user }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="outline" aria-label="Open menu" className={cn(outlineButton, "px-3 lg:hidden")} />}
      >
        <Menu />
      </SheetTrigger>
      <SheetContent className="overflow-y-auto p-4">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Logo className="px-3 pt-1" />
        <nav aria-label="Mobile" className="grid gap-1 text-base">
          <NavLinks className="h-12 px-3" onNavigate={close} />
        </nav>
        <div className="grid gap-2 border-t pt-4">
          {user ? (
            <LinkButton href={dashboardPaths[user.role]} onClick={close} size="lg" className={primaryButton}>
              Dashboard
            </LinkButton>
          ) : (
            <>
              <LinkButton href="/login" onClick={close} variant="outline" size="lg" className={outlineButton}>
                Log in
              </LinkButton>
              <LinkButton href="/register" onClick={close} size="lg" className={primaryButton}>
                Register
              </LinkButton>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
