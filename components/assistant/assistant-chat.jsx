"use client";

import { useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { MessageCircleQuestionMark, SquarePen, X } from "lucide-react";
import { MessageList } from "@/components/assistant/message-list";
import { QuestionForm } from "@/components/assistant/question-form";
import { Button } from "@/components/ui/button";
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
      <Dialog.Trigger
        render={
          <Button
            variant="default"
            aria-label="Ask the BinGo assistant"
            className="fixed right-4 bottom-4 z-30 size-14 rounded-full px-0 shadow-lg sm:right-6 sm:bottom-6"
          />
        }
      >
        <MessageCircleQuestionMark className="size-6" />
      </Dialog.Trigger>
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
        <Dialog.Title className="mr-auto text-lg font-bold">BinGo assistant</Dialog.Title>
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
