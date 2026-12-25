import { Suspense } from "react";
import { ArrowRight, BadgeCheck, CreditCard, Droplets, ListChecks, Recycle, RefreshCw, Smartphone, Sprout } from "lucide-react";
import { CallToAction } from "@/components/home/call-to-action";
import { Faq } from "@/components/home/faq";
import { FeeCalculator } from "@/components/home/fee-calculator";
import { Hero } from "@/components/home/hero";
import { RecyclingBingo } from "@/components/home/recycling-bingo";
import { ServiceAreas, ServiceAreasSkeleton } from "@/components/home/service-areas";
import { SortGame } from "@/components/home/sort-game";
import { ApprovePicture, CollectPicture, PayPicture, RecyclePicture, RequestPicture } from "@/components/illustrations/steps";
import { LinkButton } from "@/components/link-button";
import { Band, BigHeading } from "@/components/public/band";
import { CategoryGrid } from "@/components/public/category-grid";
import { CategoryPoster, PosterSkeletons, posterGridClass } from "@/components/public/category-poster";
import { ColorCard } from "@/components/public/color-card";
import { LoadError } from "@/components/public/load-states";
import { RoadSteps } from "@/components/public/road-steps";
import { Skeleton } from "@/components/ui/skeleton";
import { outlineButton } from "@/lib/button-states";
import { formatPrice } from "@/lib/format";
import { getCategories } from "@/lib/public-api";

const benefits = [
  { icon: BadgeCheck, tone: "tone-green", title: "Pay for the real weight", text: "Prices per kilogram are public, and the final fee uses the weight we record at collection." },
  { icon: ListChecks, tone: "tone-yellow", title: "Follow every step", text: "See when your request is approved, scheduled, collected and completed." },
  { icon: CreditCard, tone: "tone-dark", title: "Pay online", text: "Pay after collection, and keep your payment history in your account." },
  { icon: Recycle, tone: "tone-forest", title: "Know what was recycled", text: "We record how much of each category could be recycled and how much could not." },
];

const steps = [
  { title: "You send a request", text: "Choose your waste, address and a pickup time.", picture: <RequestPicture /> },
  { title: "We approve it", text: "Our team checks it and assigns an operator.", picture: <ApprovePicture /> },
  { title: "We collect", text: "The operator picks up your waste and records its weight.", picture: <CollectPicture /> },
  { title: "You pay the fee", text: "The final fee uses the collected weight. Pay it online.", picture: <PayPicture /> },
  { title: "We sort and recycle", text: "Your waste is sorted and sent to a recycling center.", picture: <RecyclePicture /> },
];

const recyclingFacts = [
  { icon: Droplets, title: "Clean and dry wins", text: "One greasy box can spoil a whole stack of good paper." },
  { icon: RefreshCw, title: "Glass and metal come back", text: "Both can be melted and made into new things again and again." },
  { icon: Sprout, title: "Food scraps are not rubbish", text: "Buried in a landfill they release methane. Composted, they feed the soil." },
  { icon: Smartphone, title: "Old phones need care", text: "They hold useful metals, and parts that should never reach soil or water." },
];

export default function HomePage() {
  return (
    // The curved edges are a little wider than the page. overflow-x-clip cuts them off.
    <div className="overflow-x-clip">
      <Hero />

      <Band color="paper">
        <BigHeading title="What we collect" text="Pick a category to see what we accept and what it costs." />
        <CategoryGrid fallback={<PosterSkeletons />}>
          {(categories) => (
            <div className={posterGridClass}>
              {categories.map((category, index) => (
                <CategoryPoster key={category._id} category={category} index={index}>
                  <p className="line-clamp-4">{category.description}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                    <p>
                      <span className="font-heading text-3xl font-extrabold">{formatPrice(category.pricePerKg)}</span>{" "}
                      per kg
                    </p>
                    <LinkButton
                      href={`/waste-categories?category=${category._id}`}
                      aria-label={`Learn more about ${category.name}`}
                      variant="outline"
                      className={outlineButton}
                    >
                      Learn more
                      <ArrowRight />
                    </LinkButton>
                  </div>
                </CategoryPoster>
              ))}
            </div>
          )}
        </CategoryGrid>
      </Band>

      <Band color="dark" edge="wave">
        <BigHeading title="Can you sort it?" text="Six things, six bins. Put each one where it belongs." />
        <SortGame />
      </Band>

      <Band color="cream" edge="hill">
        <BigHeading title="Why choose BinGo?" text="Fair prices, and no guessing about what happens next." />
        <div className="grid gap-5 lg:grid-cols-2">
          <ul className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <ColorCard key={benefit.title} {...benefit} />
            ))}
          </ul>
          <Suspense fallback={<Skeleton className="h-136 rounded-3xl" />}>
            <Calculator />
          </Suspense>
        </div>
      </Band>

      <Band color="green" edge="swell" road>
        <BigHeading title="How it works" text="Five stops, from your door to the recycling center." />
        <RoadSteps steps={steps} />
      </Band>

      <Band color="yellow" edge="wave">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <BigHeading title="Small habits, less landfill" text="Recycling starts in your kitchen, before we arrive." />
            <dl className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
              {recyclingFacts.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <dt className="font-heading text-2xl leading-tight font-extrabold">
                    <Icon className="mb-3 size-9 text-primary" aria-hidden="true" />
                    {title}
                  </dt>
                  <dd className="mt-2">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <RecyclingBingo />
        </div>
      </Band>

      <Band color="mint" edge="hill">
        <BigHeading title="Where we collect" text="These areas are open for pickups now." />
        <Suspense fallback={<ServiceAreasSkeleton />}>
          <ServiceAreas />
        </Suspense>
      </Band>

      <Band color="forest" edge="swell">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <BigHeading title="Questions, answered" text="Good to know before your first pickup." />
          <Faq />
        </div>
      </Band>

      <CallToAction />
    </div>
  );
}

// Loads the real prices for the calculator
async function Calculator() {
  const categories = await getCategories();
  if (!categories) return <LoadError what="prices" />;
  if (categories.length === 0) return null;
  return <FeeCalculator categories={categories} />;
}
