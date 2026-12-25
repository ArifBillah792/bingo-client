"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { CategoryIcon } from "@/components/public/category-icon";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { formatPrice, formatWeight } from "@/lib/format";
import { getItemFee, getTotalFee, minPayment } from "@/lib/pickup";
import { cn } from "@/lib/utils";

const startWeight = 5;
const maxWeight = 30;

// Uses the prices from the database and the same calculation as the request form
export function FeeCalculator({ categories }) {
  // Weight in kg of every chosen category: { [categoryId]: 5 }
  const [weights, setWeights] = useState(() =>
    Object.fromEntries(categories.slice(0, 2).map((category) => [category._id, startWeight]))
  );
  const chosen = categories.filter((category) => weights[category._id]);
  const total = getTotalFee(
    chosen.map((category) => ({ weight: weights[category._id], unitPrice: category.pricePerKg }))
  );

  function toggle(id) {
    setWeights(({ [id]: old, ...others }) => (old ? others : { ...others, [id]: startWeight }));
  }

  return (
    <div className="tone-green rounded-3xl bg-card p-5 text-card-foreground sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-2xl font-extrabold sm:text-3xl">What would it cost?</h3>
        <span className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">Estimate</span>
      </div>

      <div role="group" aria-label="Choose categories" className="mt-5 flex flex-wrap gap-2">
        {categories.map((category) => {
          const isChosen = Boolean(weights[category._id]);
          return (
            <button
              key={category._id}
              type="button"
              aria-pressed={isChosen}
              onClick={() => toggle(category._id)}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-full border-2 border-tone px-4 font-medium outline-none transition-calm focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:active:scale-95",
                isChosen ? "bg-tone text-tone-foreground" : "bg-tone-soft hover:bg-card"
              )}
            >
              {isChosen ? <Check className="size-4" /> : <CategoryIcon name={category.name} className="size-4" />}
              {category.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5">
        {chosen.length === 0 && (
          <p className="rounded-2xl border-2 border-dashed p-5 text-muted-foreground">
            Choose at least one category to see a price.
          </p>
        )}
        {chosen.map((category) => {
          const weight = weights[category._id];
          return (
            <label key={category._id} className="block">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-medium wrap-anywhere">
                  {category.name}{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    {formatPrice(category.pricePerKg)} per kg
                  </span>
                </span>
                <span className="shrink-0 text-right font-heading text-xl font-bold tabular-nums">
                  {formatWeight(weight)}
                </span>
              </span>
              <input
                type="range"
                min="0.5"
                max={maxWeight}
                step="0.5"
                value={weight}
                aria-label={`Weight of ${category.name}`}
                aria-valuetext={`${formatWeight(weight)}, ${formatPrice(getItemFee(weight, category.pricePerKg))}`}
                onChange={(event) => setWeights({ ...weights, [category._id]: Number(event.target.value) })}
                className="weight-slider"
                style={{ "--filled": `${((weight - 0.5) / (maxWeight - 0.5)) * 100}%` }}
              />
            </label>
          );
        })}
      </div>

      <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t-2 border-dashed pt-5">
        <div>
          <p className="text-muted-foreground">Estimated fee</p>
          <CountingPrice value={total} />
        </div>
        <RequestPickupButton />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        {chosen.length > 0 && total < minPayment
          ? `A pickup needs an estimated fee of at least ${formatPrice(minPayment)}.`
          : "The final fee uses the weight we record at collection."}
      </p>
    </div>
  );
}

// Counts from the old price to the new one
function CountingPrice({ value }) {
  const isReduced = useReducedMotion();
  const shown = useMotionValue(value);
  const text = useTransform(shown, formatPrice);

  useEffect(() => {
    const counting = animate(shown, value, { duration: isReduced ? 0 : 0.5, ease: "easeOut" });
    return () => counting.stop();
  }, [shown, value, isReduced]);

  return (
    <p className="font-heading text-5xl leading-tight font-extrabold tracking-tight tabular-nums sm:text-6xl">
      {/* Screen readers get the real total, not every number on the way */}
      <motion.span aria-hidden="true">{text}</motion.span>
      <span role="status" className="sr-only">{formatPrice(value)}</span>
    </p>
  );
}
