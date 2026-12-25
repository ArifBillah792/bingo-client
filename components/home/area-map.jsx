"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/public/reveal";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

// Places on the drawn map in percent: left, top. Areas after the eighth only get a card.
const places = [[24, 44], [70, 36], [42, 80], [82, 82], [50, 30], [12, 84], [62, 62], [90, 52]];

export function AreaMap({ areas }) {
  const [active, setActive] = useState(0);

  return (
    <>
      <Reveal margin="-20%" className="map relative h-80 overflow-hidden rounded-3xl border-4 border-card bg-[#CFE8D3] sm:h-96 lg:h-112">
        <MapDrawing />
        {areas.slice(0, places.length).map((area, index) => (
          <button
            key={area._id}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={cn("absolute -translate-x-1/2 -translate-y-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring", tones[index % tones.length], active === index && "z-10")}
            style={{ left: `${places[index][0]}%`, top: `${places[index][1]}%` }}
          >
            <span className="map-pin flex flex-col items-center" style={{ animationDelay: `${index * 140}ms` }}>
              <span
                className={cn(
                  "flex origin-bottom flex-col items-center transition-transform duration-300 motion-reduce:transition-none",
                  active === index ? "scale-115" : "hover:scale-108"
                )}
              >
                <span className="rounded-full bg-card px-3 py-1 text-sm font-bold whitespace-nowrap text-card-foreground sm:text-base">
                  {area.name}
                </span>
                <Pin />
              </span>
            </span>
          </button>
        ))}
        <p className="absolute bottom-3 left-3 rounded-full bg-card px-3 py-1 text-xs">A drawing, not a real map</p>
      </Reveal>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {areas.map((area, index) => (
          <li key={area._id} className={tones[index % tones.length]}>
            <button
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
              className={cn(
                "relative isolate flex h-full w-full flex-col items-start overflow-hidden rounded-3xl bg-card p-5 text-left outline-none transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2",
                active === index && "text-tone-foreground"
              )}
            >
              {/* The color grows out of the icon until it fills the card */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-5 left-5 -z-10 size-12 rounded-full bg-tone transition-transform duration-500 ease-out motion-reduce:transition-none",
                  active === index && "scale-[20]"
                )}
              />
              <span className="grid size-12 place-items-center text-tone-foreground">
                <MapPin className="size-6" aria-hidden="true" />
              </span>
              <span className="mt-4 font-heading text-2xl font-extrabold wrap-anywhere">{area.name}</span>
              <span className="font-medium">{area.city}</span>
              <span className="mt-2 wrap-anywhere">{area.description}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function Pin() {
  return (
    <svg viewBox="0 0 48 60" aria-hidden="true" className="mt-1 w-10 sm:w-13">
      <path d="M24 58C10 40 4 32 4 22a20 20 0 0 1 40 0c0 10-6 18-20 36Z" className="fill-tone" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="24" cy="22" r="8" className="fill-tone-foreground" />
    </svg>
  );
}

// Blocks, a park, a lake and roads. It shows no real place.
function MapDrawing() {
  return (
    <svg viewBox="0 0 1200 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <path d="M0 330c120-60 210 20 330-20s120-130 250-110 130 130 260 120 180-110 360-90v210H0Z" fill="#B7DCBF" />
      <path d="M560 440c-20-70 60-80 110-120s20-110 90-130 110 40 80 90-90 60-90 100 30 40 20 60Z" fill="#8CC7A0" />
      <g stroke="#FFFFFF" strokeWidth="16" fill="none" strokeLinecap="round">
        <path d="M-20 200C200 160 420 240 640 160S1000 90 1220 150" />
        <path d="M260-20c30 140-30 280 30 480M900-20c-30 160 60 300 20 480" />
        <path d="M-20 380c260-30 480 40 700-20s340-40 540 0" />
      </g>
      <g stroke="#FFFFFF" strokeWidth="7" fill="none" opacity="0.8">
        <path d="M80-20v480M430-20 470 460M1080-20l-40 480M-20 90l1240-40M-20 290l600-40" />
      </g>
      <path d="M-20 200C200 160 420 240 640 160S1000 90 1220 150" stroke="#FFC93C" strokeWidth="4" strokeDasharray="16 14" fill="none" />
      <g fill="#15803D" opacity="0.55">
        {[[140, 120], [170, 138], [350, 90], [540, 80], [990, 250], [1020, 268], [760, 90], [340, 330], [1140, 330]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="15" />
        ))}
      </g>
    </svg>
  );
}
