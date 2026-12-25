"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const habits = [
  "Rinsed a bottle",
  "Flattened a box",
  "Kept paper dry",
  "Composted peels",
  "Carried my own bag",
  "Separated glass",
  "Refilled a bottle",
  "Saved old chargers",
  "Said no to a straw",
];

// Positions of the 8 lines on a 3 x 3 card: rows, columns, diagonals
const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function RecyclingBingo() {
  const [marked, setMarked] = useState([]); // positions the visitor has tapped
  const hasBingo = lines.some((line) => line.every((position) => marked.includes(position)));

  function toggle(position) {
    setMarked((old) =>
      old.includes(position) ? old.filter((item) => item !== position) : [...old, position]
    );
  }

  return (
    <div className="rounded-2xl bg-card p-4 text-card-foreground sm:p-6">
      <p className="font-heading text-2xl font-bold">Your BinGo card</p>
      <p role="status" className="mt-1 min-h-12 text-muted-foreground">
        {hasBingo
          ? "BinGo! Three good habits in a row. Keep going."
          : "Tap what you did this week. Get three in a row."}
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        {habits.map((habit, position) => {
          const isMarked = marked.includes(position);
          return (
            <button
              key={habit}
              type="button"
              aria-pressed={isMarked}
              onClick={() => toggle(position)}
              className={cn(
                "relative aspect-square rounded-xl border-2 p-1.5 text-sm leading-tight font-medium transition-calm outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:active:scale-95 sm:text-base",
                tones[position % tones.length],
                isMarked
                  ? "bingo-pop border-tone bg-tone text-tone-foreground"
                  : "border-transparent bg-tone-soft hover:border-tone"
              )}
            >
              {habit}
              {isMarked && (
                <span className="absolute -top-2 -right-2 grid size-7 animate-in place-items-center rounded-full border-2 border-foreground bg-card text-foreground zoom-in-50">
                  <Check className="size-4" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
