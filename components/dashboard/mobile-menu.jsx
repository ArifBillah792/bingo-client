"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

// The same sidebar links in a panel that slides in on phones and tablets
export function MobileMenu({ role }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="outline" aria-label="Open menu" className="px-3 lg:hidden" />}
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className="gap-6 p-4">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Logo className="px-3 pt-1" />
        <SidebarNav role={role} onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
