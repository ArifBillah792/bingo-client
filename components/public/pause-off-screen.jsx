"use client";

import { useEffect, useRef, useState } from "react";

// Sets data-paused when its content is scrolled out of view. globals.css then pauses the animation.
export function PauseOffScreen({ children }) {
  const ref = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsPaused(!entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-paused={isPaused}>
      {children}
    </div>
  );
}
