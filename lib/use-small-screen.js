import { useEffect, useSyncExternalStore } from "react";

// Narrow phones, and phones held sideways
const query = "(max-width: 639px), (max-height: 499px)";

function subscribe(onChange) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

// True on a phone. The server does not know the screen size, so there it is false.
export function useSmallScreen() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

// A phone keyboard covers the bottom of the page and does not make the page smaller.
// This saves the part that is really visible in two CSS variables, so a full-screen
// panel can end just above the keyboard.
export function useVisibleArea() {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const { style } = document.documentElement;

    function measure() {
      if (viewport.scale > 1.01) return; // zoomed in with two fingers, not a keyboard
      style.setProperty("--visible-top", `${viewport.offsetTop}px`);
      style.setProperty("--visible-height", `${viewport.height}px`);
    }
    measure();
    viewport.addEventListener("resize", measure);
    viewport.addEventListener("scroll", measure);
    return () => {
      viewport.removeEventListener("resize", measure);
      viewport.removeEventListener("scroll", measure);
      style.removeProperty("--visible-top");
      style.removeProperty("--visible-height");
    };
  }, []);
}
