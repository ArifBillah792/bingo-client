import { useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";
import { AssistantAnswer } from "@/components/assistant/assistant-answer";
import { Button } from "@/components/ui/button";
import { suggestedQuestions } from "@/lib/assistant";

export function MessageList({ chat, onLinkClick }) {
  const { messages, loading, error, send, retry } = chat;
  const listRef = useRef(null);
  const lastQuestionRef = useRef(null);

  // Keep the newest question at the top, so a long answer is read from its beginning
  useEffect(() => {
    if (lastQuestionRef.current) {
      listRef.current.scrollTop = lastQuestionRef.current.offsetTop - 16;
    }
  }, [messages, loading, error]);

  // The clicked button disappears, so move the keyboard focus to the conversation
  function run(action) {
    listRef.current.focus();
    action();
  }

  const lastQuestion = messages.findLastIndex(({ role }) => role === "user");

  return (
    <div
      ref={listRef}
      role="log" // screen readers read new messages aloud
      aria-label="Conversation"
      tabIndex={0} // the arrow keys can scroll it
      className="relative min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
    >
      <Bubble>
        Hi! Ask me about waste, recycling or how BinGo works. You can write in English or বাংলা.
      </Bubble>

      {messages.length === 0 && (
        <ul aria-label="Suggested questions" className="grid gap-2 pt-1">
          {suggestedQuestions.map((question) => (
            <li key={question}>
              <Button
                variant="outline"
                onClick={() => run(() => send(question))}
                className="h-auto min-h-11 w-full justify-start py-2 text-left whitespace-normal"
              >
                {question}
              </Button>
            </li>
          ))}
        </ul>
      )}

      {messages.map(({ role, text }, index) =>
        role === "user" ? (
          <div
            key={index}
            ref={index === lastQuestion ? lastQuestionRef : undefined}
            className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 wrap-anywhere whitespace-pre-wrap text-primary-foreground"
          >
            <span className="sr-only">You: </span>
            {text}
          </div>
        ) : (
          <Bubble key={index}>
            <AssistantAnswer text={text} onLinkClick={onLinkClick} />
          </Bubble>
        )
      )}

      {loading && (
        <Bubble>
          <span className="sr-only">Writing an answer</span>
          <span aria-hidden="true" className="flex h-5 items-center gap-1.5">
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                style={{ animationDelay: `${delay}ms` }}
                className="size-2 rounded-full bg-primary motion-safe:animate-bounce"
              />
            ))}
          </span>
        </Bubble>
      )}

      {error && (
        <div role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/5 p-3.5">
          <p className="text-destructive">{error}</p>
          <Button variant="outline" className="mt-3" onClick={() => run(retry)}>
            <RotateCcw /> Try again
          </Button>
        </div>
      )}
    </div>
  );
}

function Bubble({ children }) {
  return (
    <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-secondary px-3.5 py-2.5">
      <span className="sr-only">Assistant: </span>
      {children}
    </div>
  );
}
