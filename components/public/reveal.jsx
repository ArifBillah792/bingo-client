"use client";

import { useEffect, useRef, useState } from "react";

// Shows its content softly, once, when it is scrolled into view.
// The page arrives with everything visible. Content is hidden only after the browser
// reports that it is still below the screen, so without JavaScript nothing is ever hidden.
export function Reveal({ children }) {
  const ref = useRef(null);
  const [state, setState] = useState("visible"); // visible, hidden or shown

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState((old) => (old === "hidden" ? "shown" : old));
        observer.disconnect(); // only once
      } else if (entry.boundingClientRect.top > 0) {
        setState("hidden");
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // The styles for data-reveal are in globals.css
  return (
    <div ref={ref} data-reveal={state}>
      {children}
    </div>
  );
}
