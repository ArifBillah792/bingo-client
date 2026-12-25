// The same limits as bingo-server/src/modules/assistant/assistant.validation.js: change both.
export const maxQuestionLength = 500;
const maxMessages = 9;

export const suggestedQuestions = [
  "What waste do you accept, and what does it cost?",
  "How do I request a pickup?",
  "Which category is an old phone charger?",
  "প্লাস্টিক কীভাবে রিসাইকেল হয়?",
];

// What the server needs as context: the last few messages, ending with the new question.
// A question that never got an answer is left out, so questions and answers take turns.
function getContext(messages) {
  return messages
    .filter(
      ({ role }, index) =>
        role === "assistant" ||
        index === messages.length - 1 ||
        messages[index + 1].role === "assistant"
    )
    .slice(-maxMessages);
}

// Sends the conversation to Express and returns the answer as text.
// It is a public route, so it needs no token and does not use apiFetch.
export async function askAssistant(messages, signal) {
  let response;
  try {
    response = await fetch("/api/v1/assistant/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: getContext(messages) }),
      signal,
    });
  } catch {
    throw new Error("Could not reach the assistant. Check your connection and try again.");
  }

  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.data) {
    throw new Error(body?.error?.message ?? "The assistant could not answer. Please try again.");
  }
  return body.data.answer;
}

// The chat is kept in this browser tab only. It survives a login or a page reload,
// and it is gone when the tab closes or the user logs out.
const storageKey = "bingo-chat";

export function loadChat() {
  if (typeof window === "undefined") return []; // Next.js also runs this on the server
  try {
    return JSON.parse(sessionStorage.getItem(storageKey)) ?? [];
  } catch {
    return [];
  }
}

export function saveChat(messages) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(messages));
  } catch {
    // Some browsers block storage. The chat still works until the page is reloaded.
  }
}
