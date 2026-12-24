"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime } from "@/lib/format";
import { useNotifications } from "@/lib/use-notifications";
import { cn } from "@/lib/utils";

function NotificationItem({ notification, onOpen, onMarkRead }) {
  const { title, message, link, isRead, createdAt } = notification;

  return (
    <li className={cn("flex items-start gap-1 pr-2", !isRead && "bg-primary/5")}>
      <Link href={link} onClick={onOpen} className="min-w-0 flex-1 p-3 hover:bg-muted">
        <p className={cn("wrap-anywhere", !isRead && "font-bold")}>
          {title}
          {!isRead && <span className="sr-only"> (unread)</span>}
        </p>
        <p className="wrap-anywhere text-muted-foreground">{message}</p>
        <p className="mt-1 text-xs text-muted-foreground">{formatDateTime(createdAt)}</p>
      </Link>
      {!isRead && (
        <Button
          variant="ghost"
          size="icon-lg"
          className="mt-2"
          aria-label={`Mark "${title}" as read`}
          title="Mark as read"
          onClick={onMarkRead}
        >
          <Check />
        </Button>
      )}
    </li>
  );
}

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { items, unread, error, reload, markOneRead, markAllRead, hasMore, showMore } =
    useNotifications();

  function handleOpenChange(isOpen) {
    setOpen(isOpen);
    if (isOpen) reload();
  }

  async function openNotification({ _id, isRead, link }) {
    setOpen(false);
    if (!isRead) await markOneRead(_id);
    // The link does nothing when its page is already open, so load the new data here
    if (link === pathname) window.location.reload();
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className="relative px-3"
            aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
          />
        }
      >
        <Bell />
        {unread > 0 && (
          <span className="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </PopoverTrigger>

      <PopoverContent className="w-96 max-w-[calc(100vw-2rem)] overflow-hidden">
        <div className="flex h-12 items-center justify-between gap-3 border-b px-3">
          <PopoverTitle className="text-base font-bold">Notifications</PopoverTitle>
          {unread > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className="font-medium text-primary hover:underline"
            >
              Mark all as read
            </button>
          )}
        </div>

        <div className="max-h-[60dvh] overflow-y-auto">
          {error && (
            <p role="alert" className="border-b p-3 text-destructive">
              {error}
            </p>
          )}
          {items === null ? (
            !error && (
              <div role="status" aria-label="Loading" className="space-y-3 p-3">
                <Skeleton className="h-14" />
                <Skeleton className="h-14" />
              </div>
            )
          ) : items.length === 0 ? (
            <p className="p-8 text-center text-muted-foreground">No notifications yet.</p>
          ) : (
            <ul className="divide-y">
              {items.map((notification) => (
                <NotificationItem
                  key={notification._id}
                  notification={notification}
                  onOpen={() => openNotification(notification)}
                  onMarkRead={() => markOneRead(notification._id)}
                />
              ))}
            </ul>
          )}
          {hasMore && (
            <Button variant="ghost" onClick={showMore} className="w-full rounded-none border-t">
              Show older
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
