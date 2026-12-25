"use client";

import { useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import {
  BananaPicture,
  BottlePicture,
  BoxPicture,
  CanPicture,
  JarPicture,
  PhonePicture,
} from "@/components/illustrations/waste-items";
import { CategoryIcon } from "@/components/public/category-icon";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { Button } from "@/components/ui/button";
import { outlineButton } from "@/lib/button-states";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

// The game does not use the API, so it always works
const items = [
  { name: "Water bottle", bin: "Plastic", picture: BottlePicture, hint: "It is light and you can squeeze it. What is it made of?" },
  { name: "Banana peel", bin: "Organic", picture: BananaPicture, hint: "It grew on a plant and can become compost." },
  { name: "Drink can", bin: "Metal", picture: CanPicture, hint: "It can be melted and rolled into a new can." },
  { name: "Old phone", bin: "E-waste", picture: PhonePicture, hint: "It once needed a charger. Which bin takes electronics?" },
  { name: "Cardboard box", bin: "Paper & Cardboard", picture: BoxPicture, hint: "Fold it flat and keep it dry. Its name helps you." },
  { name: "Jam jar", bin: "Glass", picture: JarPicture, hint: "You can see through it, and it breaks if you drop it." },
];
const bins = [
  { name: "Glass", tone: "tone-green" },
  { name: "Metal", tone: "tone-dark" },
  { name: "Plastic", tone: "tone-leaf" },
  { name: "Paper & Cardboard", tone: "tone-yellow" },
  { name: "E-waste", tone: "tone-forest" },
  { name: "Organic", tone: "tone-dark" },
];

const firstTryPoints = 10;
const laterPoints = 5;
const bestScore = items.length * firstTryPoints;
const startMessage = "Drag each thing to its bin. Or tap a thing, then tap a bin.";

// The bin under the finger or the mouse
function findBin(event) {
  const elements = document.elementsFromPoint(event.clientX, event.clientY);
  return elements.map((element) => element.closest("[data-bin]")).find(Boolean)?.dataset.bin ?? null;
}

export function SortGame() {
  const [sorted, setSorted] = useState([]); // names of the things that are in their bin
  const [missed, setMissed] = useState([]); // names that went to a wrong bin first
  const [selected, setSelected] = useState(null);
  const [overBin, setOverBin] = useState(null); // while dragging
  const [openBin, setOpenBin] = useState(null); // just after a right answer
  const [shaking, setShaking] = useState(null);
  const [message, setMessage] = useState(startMessage);
  const wasDragged = useRef(false);

  const score = sorted.reduce((sum, name) => sum + (missed.includes(name) ? laterPoints : firstTryPoints), 0);
  const isFinished = sorted.length === items.length;

  function sort(name, bin) {
    const item = items.find((one) => one.name === name);
    if (item.bin !== bin) {
      setMissed((old) => [...old, name]);
      setShaking(name);
      setMessage(`Not ${bin}. ${item.hint}`);
      return;
    }
    setSorted((old) => [...old, name]);
    setSelected(null);
    setMessage(`Yes! ${name} goes to ${bin}.`);
    setOpenBin(bin);
    setTimeout(() => setOpenBin((old) => (old === bin ? null : old)), 900);
  }

  function handleItemClick(name) {
    // The browser also sends a click at the end of a drag
    if (wasDragged.current) return;
    setSelected(selected === name ? null : name);
    setMessage(selected === name ? startMessage : `${name}: now choose its bin.`);
  }

  function handleBinClick(bin) {
    if (isFinished) return;
    if (selected) sort(selected, bin);
    else setMessage("First choose a thing, then its bin.");
  }

  function playAgain() {
    setSorted([]);
    setMissed([]);
    setMessage(startMessage);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="tone-green relative rounded-3xl bg-card p-4 text-card-foreground sm:p-8">
        {isFinished && <Confetti />}

        <div className="flex items-start justify-between gap-4">
          <p role="status" className="min-h-14 text-lg font-medium text-pretty sm:text-xl">
            {isFinished ? `All sorted! You scored ${score} of ${bestScore}.` : message}
          </p>
          <p className="shrink-0 rounded-2xl bg-accent px-4 py-2 text-center text-sm text-accent-foreground">
            Score
            {/* A new key starts the pop again */}
            <span key={score} className="bingo-pop block font-heading text-3xl leading-none font-extrabold tabular-nums">
              {score}
            </span>
          </p>
        </div>

        <div className="relative mt-4">
          <ul className={cn("grid grid-cols-3 gap-2 sm:gap-4 lg:grid-cols-6", isFinished && "invisible")}>
            {items.map(({ name, picture: Picture }) => (
              <li key={name} className="h-30 sm:h-38">
                {sorted.includes(name) ? (
                  <span className="grid h-full place-items-center rounded-2xl border-2 border-dashed">
                    <Check className="size-6 text-primary" aria-label={`${name} is sorted`} />
                  </span>
                ) : (
                  <motion.button
                    type="button"
                    aria-pressed={selected === name}
                    drag
                    dragSnapToOrigin
                    dragMomentum={false}
                    whileDrag={{ scale: 1.15, zIndex: 20 }}
                    onPointerDown={() => (wasDragged.current = false)}
                    onDragStart={() => (wasDragged.current = true)}
                    onDrag={(event) => setOverBin(findBin(event))}
                    onDragEnd={(event) => {
                      const bin = findBin(event);
                      setOverBin(null);
                      if (bin) sort(name, bin);
                    }}
                    onClick={() => handleItemClick(name)}
                    onAnimationEnd={() => setShaking(null)}
                    className={cn(
                      "relative flex h-full w-full cursor-grab touch-none flex-col items-center gap-1 rounded-2xl border-2 bg-background p-2 text-sm leading-tight font-medium outline-none select-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 active:cursor-grabbing sm:p-3 sm:text-base",
                      selected === name ? "border-primary bg-tone-soft" : "hover:border-primary",
                      shaking === name && "game-shake"
                    )}
                  >
                    <span className="min-h-0 w-full flex-1">
                      <Picture />
                    </span>
                    {name}
                  </motion.button>
                )}
              </li>
            ))}
          </ul>

          {isFinished && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-center">
              <p className="bingo-pop font-heading text-6xl leading-none font-extrabold tracking-tight sm:text-8xl">
                {score} / {bestScore}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="outline" size="lg" onClick={playAgain} className={outlineButton}>
                  <RotateCcw /> Play again
                </Button>
                <RequestPickupButton />
              </div>
            </div>
          )}
        </div>

        <ul className="mt-6 grid grid-cols-3 gap-x-2 gap-y-4 sm:gap-x-4 lg:grid-cols-6">
          {bins.map(({ name: bin, tone }) => (
            <li key={bin}>
              <Bin
                name={bin}
                tone={tone}
                isOpen={openBin === bin || overBin === bin}
                isHappy={openBin === bin}
                isWaiting={selected !== null}
                onClick={() => handleBinClick(bin)}
              />
            </li>
          ))}
        </ul>
        {/* The street the bins stand on */}
        <div aria-hidden="true" className="mt-3 h-3 rounded-full bg-foreground" />
      </div>
    </MotionConfig>
  );
}

function Bin({ name, tone, isOpen, isHappy, isWaiting, onClick }) {
  return (
    <button
      type="button"
      data-bin={name}
      onClick={onClick}
      className={cn(
        "group flex h-full w-full flex-col items-center justify-end gap-2 rounded-2xl p-1 text-sm leading-tight font-bold outline-none focus-visible:ring-3 focus-visible:ring-ring sm:text-base",
        tone,
        isWaiting && "bg-tone-soft",
        isHappy && "bingo-pop"
      )}
    >
      <span className="flex min-h-9 items-end text-center">{name}</span>
      <svg viewBox="0 0 100 118" aria-hidden="true" className="w-full max-w-32 overflow-visible">
        <g
          className={cn(
            "origin-bottom-left fill-tone transition-transform duration-200 [transform-box:fill-box] motion-reduce:transition-none",
            isOpen ? "-rotate-40" : "group-hover:-rotate-12"
          )}
        >
          <rect x="38" y="6" width="24" height="14" rx="5" />
          <rect x="5" y="16" width="90" height="13" rx="6" />
        </g>
        <path d="M13 34h74l-7 72a10 10 0 0 1-10 9H30a10 10 0 0 1-10-9Z" className="fill-tone" />
        <CategoryIcon name={name} x="31" y="54" width="38" height="38" className="text-tone-foreground" />
      </svg>
    </button>
  );
}

// 42 colored papers that fall once. Every number comes from the index, so nothing is random.
function Confetti() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-3xl">
      {Array.from({ length: 42 }, (_, index) => (
        <span
          key={index}
          className={cn("confetti absolute -top-4 h-4 w-2.5 rounded-xs bg-tone", tones[index % tones.length])}
          style={{
            left: `${(index * 61) % 100}%`,
            animationDelay: `${((index * index * 7) % 23) * 45}ms`,
            "--turn": `${360 + (index % 5) * 160}deg`,
          }}
        />
      ))}
    </div>
  );
}
