"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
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
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setIsScrolled(y > 40));

  return (
    // The header is an empty strip, so clicks beside the bar reach the page
    <header className="pointer-events-none sticky top-0 z-30 h-18 px-3 pt-2 sm:px-6">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex w-full items-center gap-3 rounded-2xl border bg-card pr-2 pl-3 shadow-md transition-[max-width,height] duration-300 ease-out motion-reduce:transition-none sm:pl-4",
          isScrolled ? "h-13 max-w-4xl" : "h-16 max-w-7xl"
        )}
      >
        <Link href="/" aria-label="BinGo home" className="mr-auto rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2">
          <Logo />
        </Link>

        <MainNav />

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

// Links for large screens. The yellow highlight slides to the link under the mouse or with the
// keyboard focus, and back to the current page. layoutId tells Motion it is the same element.
function MainNav() {
  const pathname = usePathname();
  const isReduced = useReducedMotion();
  const [pointed, setPointed] = useState(null);
  const highlighted = pointed ?? pathname;

  return (
    <motion.nav
      layoutRoot
      aria-label="Main"
      onPointerLeave={() => setPointed(null)}
      onBlur={() => setPointed(null)}
      className="hidden items-center lg:flex"
    >
      {publicLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          onPointerEnter={() => setPointed(href)}
          onFocus={() => setPointed(href)}
          className="relative flex h-10 items-center rounded-lg px-4 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          {highlighted === href && (
            <motion.span
              layoutId="nav-highlight"
              transition={isReduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
              className="absolute inset-0 rounded-lg bg-accent"
            />
          )}
          <span className="relative">{label}</span>
        </Link>
      ))}
    </motion.nav>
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
