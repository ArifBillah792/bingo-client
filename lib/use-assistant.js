import { useEffect, useRef, useState } from "react";
import { askAssistant, loadChat, saveChat } from "@/lib/assistant";

// The conversation of the chat window: [{ role: "user" | "assistant", text }]
export function useAssistant() {
  const [messages, setMessages] = useState(loadChat);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const requestRef = useRef(null); // lets us stop the running request

  // Stop waiting when the user leaves the page
  useEffect(() => () => requestRef.current?.abort(), []);

  function update(newMessages) {
    setMessages(newMessages);
    saveChat(newMessages);
  }

  async function ask(conversation) {
    const request = new AbortController();
    requestRef.current = request;
    update(conversation);
    setError("");
    setLoading(true);
    try {
      const answer = await askAssistant(conversation, request.signal);
      if (request.signal.aborted) return;
      update([...conversation, { role: "assistant", text: answer }]);
    } catch (problem) {
      if (request.signal.aborted) return;
      setError(problem.message);
    }
    setLoading(false);
  }

  function startAgain() {
    requestRef.current?.abort();
    update([]);
    setError("");
    setLoading(false);
  }

  // Also true after a reload in the middle of a question, so the user can still retry
  const isUnanswered = !loading && messages.at(-1)?.role === "user";

  return {
    messages,
    loading,
    error: isUnanswered ? error || "This question was not answered." : "",
    send: (text) => ask([...messages, { role: "user", text }]),
    retry: () => ask(messages), // the last message is still the question that failed
    startAgain,
  };
}
