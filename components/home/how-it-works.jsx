"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ApprovePicture,
  CollectPicture,
  PayPicture,
  RecyclePicture,
  RequestPicture,
} from "@/components/illustrations/steps";
import { Truck } from "@/components/illustrations/truck";
import { cn } from "@/lib/utils";

const steps = [
  { title: "You send a request", text: "Choose your waste, address and a pickup time.", picture: RequestPicture, tone: "tone-blue" },
  { title: "We approve it", text: "Our team checks it and assigns an operator.", picture: ApprovePicture, tone: "tone-yellow" },
  { title: "We collect", text: "The operator picks up your waste and records its weight.", picture: CollectPicture, tone: "tone-orange" },
  { title: "You pay the fee", text: "The final fee uses the collected weight. Pay it online.", picture: PayPicture, tone: "tone-violet" },
  { title: "We sort and recycle", text: "Your waste is sorted and sent to a recycling center.", picture: RecyclePicture, tone: "tone-green" },
];

export function HowItWorks() {
  const listRef = useRef(null);
  // 0 when the list enters the screen, 1 when it is near the middle
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.9", "end 0.7"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "92%"]);

  return (
    <ol ref={listRef} className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
      {/* The road: down the left side on phones, across the page on desktop */}
      <li
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-10 rounded-full bg-foreground lg:inset-x-0 lg:top-49 lg:bottom-auto lg:h-10 lg:w-auto"
      >
        <span className="absolute inset-y-4 left-1/2 -ml-px border-l-2 border-dashed border-accent lg:inset-x-4 lg:inset-y-auto lg:top-1/2 lg:left-4 lg:border-t-2 lg:border-l-0" />
        <motion.span style={{ left }} className="absolute bottom-3 z-10 hidden w-20 lg:block">
          <Truck />
        </motion.span>
      </li>

      {steps.map(({ title, text, picture: Picture, tone }, index) => (
        <li
          key={title}
          className="group relative grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-4 lg:flex lg:flex-col lg:gap-5"
        >
          <span className="row-span-2 grid size-10 place-items-center rounded-full border-4 border-foreground bg-accent font-heading text-lg font-bold text-accent-foreground lg:order-2">
            {index + 1}
          </span>
          <div className={cn("h-44 rounded-2xl border bg-tone-soft p-3 lg:order-1", tone)}>
            <div className="h-full transition-calm motion-safe:group-hover:-translate-y-1.5">
              <Picture />
            </div>
          </div>
          <div className="lg:order-3">
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-1 text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
