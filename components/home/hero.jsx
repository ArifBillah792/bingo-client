import { MouseDepth } from "@/components/home/mouse-depth";
import { StreetScene } from "@/components/illustrations/street-scene";
import { LinkButton } from "@/components/link-button";
import { PauseOffScreen } from "@/components/public/pause-off-screen";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { outlineButton } from "@/lib/button-states";
import { cn } from "@/lib/utils";

const words = ["Your", "waste", "has", "somewhere", "better", "to", "go."];
const bigButton = "h-14 px-7 text-base";

export function Hero() {
  return (
    // The negative margin puts the hero behind the floating navbar
    <MouseDepth className="relative -mt-18 overflow-hidden bg-accent pt-18 text-accent-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 pt-10 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16 lg:pt-16">
        {/* cqi is 1% of the width of this column, so the headline always fits inside it */}
        <div className="@container min-w-0">
          <h1 className="text-[clamp(2.5rem,12cqi,4.5rem)] leading-none font-extrabold tracking-[-0.035em] text-balance">
            {words.map((word, index) => (
              <span key={word}>
                {/* The outer span hides the word until it has risen */}
                <span className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom">
                  <span
                    className={cn("hero-word inline-block", word === "better" && "text-primary")}
                    style={{ animationDelay: `${index * 90}ms` }}
                  >
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h1>
        </div>
        <div className="lg:pb-2">
          <p className="max-w-xl text-lg text-pretty sm:text-xl">
            Book a pickup for your home or business. BinGo collects it, weighs it, and sends it on
            to be recycled.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <RequestPickupButton label="Request waste pickup" className={bigButton} />
            <LinkButton href="/services" variant="outline" size="lg" className={cn(outlineButton, bigButton)}>
              Explore services
            </LinkButton>
          </div>
        </div>
      </div>
      <PauseOffScreen>
        <StreetScene className="mt-6 block h-60 w-full sm:h-72 lg:h-88" />
      </PauseOffScreen>
    </MouseDepth>
  );
}
