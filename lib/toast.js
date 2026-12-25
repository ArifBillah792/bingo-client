import { toast } from "sonner";

// The only file that calls sonner. Every page uses these functions, so all messages
// look and behave the same. The design is in components/toaster.jsx.

const errorDuration = 10 * 1000; // reading an error takes longer than reading "Saved"

// Only the newest message is on screen, so the same one is never there twice
export function showSuccess(text) {
  toast.dismiss();
  toast.success(text);
}

// problem: a text, or the error from a catch block.
// Our own errors are plain Errors with a clear text. Any other kind, like a TypeError,
// comes from the browser or a mistake in the code, and its text is technical.
export function showError(problem) {
  const isOurs = typeof problem === "string" || problem?.name === "Error";
  const text = isOurs ? (problem.message ?? problem) : "Something went wrong. Please try again.";
  toast.dismiss();
  toast.error(text, { duration: errorDuration });
}

// For a login: the message waits in this browser tab until the next dashboard has opened.
// It also survives the trip to Google, which loads the whole page again.
const storageKey = "bingo-toast";

export function saveToast(text) {
  try {
    sessionStorage.setItem(storageKey, text);
  } catch {
    // Some browsers block storage. Then the login works without a message.
  }
}

export function clearSavedToast() {
  try {
    sessionStorage.removeItem(storageKey);
  } catch {}
}

export function showSavedToast() {
  try {
    const text = sessionStorage.getItem(storageKey);
    clearSavedToast();
    if (text) showSuccess(text);
  } catch {}
}
