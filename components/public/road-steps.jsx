"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Truck, TruckFromAbove } from "@/components/illustrations/truck";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

// Where the five steps lie on the big road, which is 1000 wide and 608 high
const stops = [
  { x: 140, y: 350 },
  { x: 320, y: 260 },
  { x: 500, y: 350 },
  { x: 680, y: 260 },
  { x: 860, y: 350 },
];
const road =
  "M-20 300C40 350 90 350 140 350S260 260 320 260S440 350 500 350S620 260 680 260S800 350 860 350S980 310 1020 300";

// Five steps along a road. The truck drives with the scrolling, and lights each step it reaches.
// steps: exactly five of { title, text, picture }. A picture is a finished element like <PayPicture />
export function RoadSteps({ steps }) {
  const listRef = useRef(null);
  const roadRef = useRef(null); // the curved road, only on large screens
  const truckRef = useRef(null);
  const smallTruckRef = useRef(null); // seen from above, on phones and tablets
  const [reached, setReached] = useState(stops.length); // how many steps are lit
  const isReduced = useReducedMotion();

  // 0 when the road enters the screen, 1 when its end is in the middle. The spring makes it smooth.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.65"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  // Puts the truck on the road and lights the steps it has passed
  function drive(value) {
    if (!roadRef.current) return; // the page is closing, and the road is already gone
    const part = Math.min(Math.max(value, 0), 1);
    const width = roadRef.current.clientWidth; // 0 when the big road is hidden

    if (width > 0) {
      const path = roadRef.current.querySelector("path");
      const distance = 60 + part * (path.getTotalLength() - 150);
      const point = path.getPointAtLength(distance);
      const next = path.getPointAtLength(distance + 4);
      const x = (point.x * width) / 1000;
      const angle = Math.atan2(next.y - point.y, ((next.x - point.x) * width) / 1000);
      truckRef.current.style.transform = `translate(${x}px, ${point.y}px) rotate(${angle}rad)`;
      setReached(stops.filter((stop) => stop.x <= point.x + 20).length);
    } else {
      const rows = [...listRef.current.querySelectorAll("[data-step]")];
      const y = part * (listRef.current.clientHeight - 76);
      smallTruckRef.current.style.transform = `translateY(${y}px)`;
      setReached(rows.filter((row) => row.offsetTop <= y + 60).length);
    }
  }

  useMotionValueEvent(progress, "change", (value) => {
    if (!isReduced) drive(value);
  });

  // Runs once at the start, and again when the screen size changes
  useEffect(() => {
    const observer = new ResizeObserver(() => drive(isReduced ? 1 : progress.get()));
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [isReduced, progress]);

  return (
    <ol ref={listRef} className="relative grid gap-8 lg:block lg:h-152">
      <li aria-hidden="true" className="absolute inset-y-0 left-0 w-12 rounded-full bg-foreground lg:hidden">
        <span className="absolute inset-y-5 left-1/2 -ml-px border-l-2 border-dashed border-accent" />
        <span ref={smallTruckRef} className="absolute top-1.5 left-1.5 z-20 w-9">
          <TruckFromAbove />
        </span>
      </li>
      <li aria-hidden="true" className="absolute inset-0 hidden lg:block">
        <svg
          ref={roadRef}
          viewBox="0 0 1000 608"
          preserveAspectRatio="none"
          fill="none"
          className="h-full w-full overflow-visible"
        >
          <path d={road} stroke="#14251C" strokeWidth="50" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d={road} stroke="#FFC93C" strokeWidth="3" strokeDasharray="18 16" vectorEffect="non-scaling-stroke" />
        </svg>
        <span ref={truckRef} className="absolute top-0 left-0 z-20">
          {/* The wheels stand on the point that moves along the road */}
          <Truck className="absolute -top-16 -left-16 w-32 max-w-none" />
        </span>
      </li>

      {steps.map(({ title, text, picture }, index) => {
        const { x, y } = stops[index];
        const isLit = index < reached;
        return (
          <li
            key={title}
            data-step
            className={cn("relative grid grid-cols-[3rem_1fr] gap-4 lg:static lg:block", tones[index])}
            style={{ "--x": `${x / 10}%`, "--y": `${y}px` }}
          >
            <span
              className={cn(
                "z-10 mt-4 grid size-10 place-items-center justify-self-center rounded-full border-4 border-foreground font-heading text-lg font-bold transition duration-300 lg:absolute lg:top-(--y) lg:left-(--x) lg:mt-0 lg:size-14 lg:-translate-1/2 lg:text-2xl",
                isLit ? "bg-accent text-accent-foreground" : "bg-foreground text-background"
              )}
            >
              {index + 1}
            </span>
            <div
              className={cn(
                "rounded-3xl p-3 transition duration-300 lg:absolute lg:left-(--x) lg:w-[27%] lg:-translate-x-1/2",
                index % 2 === 0 ? "lg:top-0" : "lg:bottom-0",
                isLit ? "bg-card text-card-foreground" : "bg-black/20 motion-safe:scale-94"
              )}
            >
              <div className={cn("h-32 rounded-2xl bg-tone-soft p-2 transition-opacity duration-300 lg:h-28", !isLit && "opacity-40")}>
                {picture}
              </div>
              <div className="p-2 pb-1">
                <h3 className="text-xl font-extrabold xl:text-2xl">{title}</h3>
                <p className="mt-1">{text}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
