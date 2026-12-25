import { Truck } from "@/components/illustrations/truck";
import { BinShape } from "@/components/illustrations/bin";
import { Band } from "@/components/public/band";
import { LinkButton } from "@/components/link-button";
import { PauseOffScreen } from "@/components/public/pause-off-screen";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { outlineButton } from "@/lib/button-states";
import { cn } from "@/lib/utils";

const bigButton = "h-14 px-7 text-base";

// The last thing before the footer. The street at the bottom becomes the footer.
export function CallToAction() {
  return (
    <>
      <Band color="yellow" edge="hill" className="pb-10 lg:pb-12">
        <div className="tone-green text-center">
          <h2 className="mx-auto max-w-5xl text-[clamp(2.5rem,7vw,5.25rem)] leading-none font-extrabold tracking-[-0.035em] text-balance">
            Ready to clear some space?
          </h2>
          <p className="mt-6 text-lg sm:text-xl">Send your first request today.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <RequestPickupButton className={bigButton} />
            <LinkButton href="/waste-categories" variant="outline" size="lg" className={cn(outlineButton, bigButton)}>
              See all categories
            </LinkButton>
          </div>
        </div>
      </Band>
      <PauseOffScreen>
        {/* header-scene and the scene-* classes are in globals.css */}
        <div className="header-scene overflow-hidden bg-accent">
          <div className="mx-auto flex max-w-7xl items-end justify-center gap-4 px-4 sm:gap-10">
            <Truck animated className="-mb-2 w-60 sm:w-96 lg:-mb-3 lg:w-136" />
            <svg viewBox="0 0 156 66" aria-hidden="true" className="w-24 sm:w-44 lg:w-60">
              {[["#15803D", "#FFFFFF"], ["#14251C", "#FFC93C"], ["#F7F9F2", "#14251C"]].map(([color, symbol], index) => (
                <g key={color} transform={`translate(${index * 54} 0)`}>
                  <BinShape color={color} symbol={symbol} />
                </g>
              ))}
            </svg>
          </div>
          <div className="relative h-5 overflow-hidden bg-foreground">
            <div className="scene-road" />
          </div>
        </div>
      </PauseOffScreen>
    </>
  );
}
