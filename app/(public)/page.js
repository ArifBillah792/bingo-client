import { Suspense } from "react";
import { ArrowRight, BadgeCheck, CreditCard, ListChecks, Recycle } from "lucide-react";
import { ExampleReceipt, ReceiptSkeleton } from "@/components/home/example-receipt";
import { Faq } from "@/components/home/faq";
import { HowItWorks } from "@/components/home/how-it-works";
import { RecyclingBingo } from "@/components/home/recycling-bingo";
import { ServiceAreas, ServiceAreasSkeleton } from "@/components/home/service-areas";
import { StreetScene } from "@/components/illustrations/street-scene";
import { LinkButton } from "@/components/link-button";
import { CategoryCard, cardGridClass } from "@/components/public/category-card";
import { CategoryGrid } from "@/components/public/category-grid";
import { PauseOffScreen } from "@/components/public/pause-off-screen";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { Container, Section, SectionHeading } from "@/components/public/section";
import { outlineButton, primaryButton } from "@/lib/button-states";
import { cn } from "@/lib/utils";

const benefits = [
  { icon: BadgeCheck, tone: "tone-orange", title: "Pay for the real weight", text: "Prices per kilogram are public, and the final fee uses the weight we record at collection." },
  { icon: ListChecks, tone: "tone-blue", title: "Follow every step", text: "See when your request is approved, scheduled, collected and completed." },
  { icon: CreditCard, tone: "tone-violet", title: "Pay online", text: "Pay after collection, and keep your payment history in your account." },
  { icon: Recycle, tone: "tone-yellow", title: "Know what was recycled", text: "We record how much of each category could be recycled and how much could not." },
];

const recyclingFacts = [
  { title: "Clean and dry wins", text: "One greasy box can spoil a whole stack of good paper." },
  { title: "Glass and metal come back", text: "Both can be melted and made into new things again and again." },
  { title: "Food scraps are not rubbish", text: "Buried in a landfill they release methane. Composted, they feed the soil." },
  { title: "Old phones need care", text: "They hold useful metals, and parts that should never reach soil or water." },
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-accent text-accent-foreground">
        <Container className="grid gap-6 pt-12 pb-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-12 lg:pt-16">
          <h1 className="text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl sm:text-balance lg:text-7xl">
            Your waste has somewhere better to go.
          </h1>
          <div>
            <p className="text-lg text-pretty">
              Book a pickup for your home or business. BinGo collects it, weighs it, and sends it on
              to be recycled.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <RequestPickupButton label="Request waste pickup" className={primaryButton} />
              <LinkButton href="/services" variant="outline" size="lg" className={outlineButton}>
                Explore services
              </LinkButton>
            </div>
          </div>
        </Container>
        <PauseOffScreen>
          <StreetScene className="block h-60 w-full sm:h-72 lg:h-88" />
        </PauseOffScreen>
      </section>

      <Section reveal>
        <SectionHeading title="What we collect" text="Pick a category to see what we accept and what it costs." />
        <CategoryGrid>
          {(categories) => (
            <div className={cardGridClass}>
              {categories.map((category) => (
                <CategoryCard key={category._id} category={category} colorful>
                  <LinkButton
                    href={`/waste-categories?category=${category._id}`}
                    aria-label={`Learn more about ${category.name}`}
                    variant="outline"
                    className={outlineButton}
                  >
                    Learn more
                    <ArrowRight className="transition-calm motion-safe:group-hover:translate-x-1" />
                  </LinkButton>
                </CategoryCard>
              ))}
            </div>
          )}
        </CategoryGrid>
      </Section>

      <Section reveal className="bg-secondary">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading title="Why choose BinGo?" text="Fair prices, and no guessing about what happens next." />
            {/* The negative margins hide the padding of the rows, so the text stays in line */}
            <ul className="-mx-3 -my-3 grid">
              {benefits.map(({ icon: Icon, tone, title, text }) => (
                <li key={title} className={cn("flex gap-4 rounded-xl p-3 transition-calm hover:bg-tone-soft", tone)}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tone text-tone-foreground">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="mt-1 text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Suspense fallback={<ReceiptSkeleton />}>
            <ExampleReceipt />
          </Suspense>
        </div>
      </Section>

      <Section reveal className="bg-card">
        <SectionHeading title="How it works" text="Five stops, from your door to the recycling center." />
        <HowItWorks />
      </Section>

      <Section reveal className="bg-primary text-primary-foreground">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading title="Small habits, less landfill" text="Recycling starts in your kitchen, before we arrive." />
            <dl className="grid gap-6 sm:grid-cols-2">
              {recyclingFacts.map(({ title, text }) => (
                <div key={title}>
                  <dt className="font-heading text-xl font-bold">{title}</dt>
                  <dd className="mt-1 text-white">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <RecyclingBingo />
        </div>
      </Section>

      <Section reveal>
        <SectionHeading title="Where we collect" text="These areas are open for pickups now." />
        <Suspense fallback={<ServiceAreasSkeleton />}>
          <ServiceAreas />
        </Suspense>
      </Section>

      <Section reveal className="bg-secondary">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionHeading title="Questions, answered" text="Ready to clear some space? Send your first request today." className="mb-6" />
            <RequestPickupButton className={primaryButton} />
          </div>
          <Faq />
        </div>
      </Section>
    </>
  );
}
