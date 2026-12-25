"use client";

import { useRef } from "react";

// Moves everything inside that has data-depth a little against the mouse.
// data-depth is the full distance in pixels: far things get a small number.
// Touch screens skip it. globals.css makes the movement soft, and turns it off with reduced motion.
export function MouseDepth({ children, ...props }) {
  const ref = useRef(null);

  function handleMove(event) {
    if (event.pointerType !== "mouse") return;
    const position = event.clientX / window.innerWidth - 0.5; // -0.5 at the left, 0.5 at the right
    for (const layer of ref.current.querySelectorAll("[data-depth]")) {
      layer.style.setProperty("--shift", `${-position * layer.dataset.depth}px`);
    }
  }

  return (
    <section ref={ref} onPointerMove={handleMove} {...props}>
      {children}
    </section>
  );
}
