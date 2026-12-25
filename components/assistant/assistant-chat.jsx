"use client";

import { useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { SquarePen, X } from "lucide-react";
import { MessageList } from "@/components/assistant/message-list";
import { QuestionForm } from "@/components/assistant/question-form";
import { LogoFace } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { primaryButton } from "@/lib/button-states";
import { useAssistant } from "@/lib/use-assistant";
import { useSmallScreen, useVisibleArea } from "@/lib/use-small-screen";
import { cn } from "@/lib/utils";

// The floating button and its chat window. On a computer the page behind it still works.
// On a phone the window fills the screen, so there it is modal.
export function AssistantChat() {
  const [open, setOpen] = useState(false);
  const isPhone = useSmallScreen();
  const chat = useAssistant();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen} modal={isPhone} disablePointerDismissal>
      {/* Phones: a bar with its own place at the bottom, so no text or button is under it.
          Larger screens: only the round button in the corner. */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-between border-t bg-card pr-2 pl-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-auto sm:border-0 sm:bg-transparent sm:p-0">
        <p className="text-sm font-medium sm:hidden">Questions about waste?</p>
        <Dialog.Trigger
          render={
            <Button
              aria-label="Ask AI, the BinGo assistant"
              className={cn(primaryButton, "h-10 gap-2 rounded-full pr-4 pl-2.5 text-base font-bold sm:h-12 sm:pr-5 sm:pl-3 sm:shadow-lg")}
            />
          }
        >
          <LogoFace className="size-7 text-accent" />
          Ask AI
        </Dialog.Trigger>
      </div>
      <Dialog.Portal>
        <ChatWindow chat={chat} isPhone={isPhone} onClose={() => setOpen(false)} />
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ChatWindow({ chat, isPhone, onClose }) {
  const inputRef = useRef(null);
  useVisibleArea();

  return (
    <Dialog.Popup
      // After a touch the window itself gets the focus, so the keyboard does not cover
      // the suggested questions
      initialFocus={(openedWith) => (openedWith === "touch" ? true : inputRef.current)}
      className={cn(
        "fixed z-40 flex flex-col overflow-hidden bg-card text-sm text-card-foreground outline-none transition duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-ending-style:translate-y-4 motion-safe:data-starting-style:translate-y-4",
        isPhone
          ? "inset-x-0 top-(--visible-top,0px) h-(--visible-height,100dvh)"
          : "right-6 bottom-6 h-[min(36rem,calc(100dvh-3rem))] w-96 rounded-2xl border shadow-xl"
      )}
    >
      <header className="flex items-center gap-1 border-b bg-accent py-2 pr-2 pl-4 text-accent-foreground">
        <LogoFace className="size-7 text-primary" />
        <Dialog.Title className="mr-auto pl-1 text-lg font-bold">BinGo assistant</Dialog.Title>
        {chat.messages.length > 0 && (
          <Button
            variant="ghost"
            className="px-3 hover:bg-black/10"
            onClick={() => {
              chat.startAgain();
              inputRef.current.focus();
            }}
          >
            <SquarePen /> New chat
          </Button>
        )}
        <Dialog.Close
          render={
            <Button variant="ghost" aria-label="Close" className="size-10 px-0 hover:bg-black/10" />
          }
        >
          <X className="size-5" />
        </Dialog.Close>
      </header>

      <MessageList chat={chat} onLinkClick={isPhone ? onClose : undefined} />
      <QuestionForm inputRef={inputRef} loading={chat.loading} onSend={chat.send} />
    </Dialog.Popup>
  );
}
