import { useState } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { maxQuestionLength } from "@/lib/assistant";

export function QuestionForm({ inputRef, loading, onSend }) {
  const [text, setText] = useState("");
  const canSend = !loading && text.trim() !== "";

  function submit(event) {
    event.preventDefault();
    if (!canSend) return;
    onSend(text.trim());
    setText("");
  }

  function handleKeyDown(event) {
    // Shift + Enter starts a new line. isComposing is true while a Bangla keyboard is
    // still building a letter, and then Enter only finishes that letter.
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) submit(event);
  }

  return (
    <form onSubmit={submit} className="border-t p-3">
      <div className="flex items-end gap-2">
        <Textarea
          ref={inputRef}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={maxQuestionLength}
          rows={1}
          enterKeyHint="send"
          aria-label="Your question"
          placeholder="Ask a question"
          className="max-h-32 min-h-11 resize-none py-2.5"
        />
        <Button type="submit" disabled={!canSend} aria-label="Send" className="size-11 px-0">
          <SendHorizontal className="size-5" />
        </Button>
      </div>
      <p className="mt-2 flex justify-between gap-3 text-xs text-muted-foreground">
        <span>AI can make mistakes. Please do not share private information.</span>
        {text.length > maxQuestionLength - 100 && (
          <span className="shrink-0">
            {text.length}/{maxQuestionLength}
          </span>
        )}
      </p>
    </form>
  );
}
