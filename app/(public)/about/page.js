import { CollectPicture, RecyclePicture, RequestPicture } from "@/components/illustrations/steps";
import { LinkButton } from "@/components/link-button";
import { PageHeader } from "@/components/public/page-header";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { Section, SectionHeading } from "@/components/public/section";

export const metadata = {
  title: "About us",
  description: "Why BinGo exists and how customers, operators and our team work together.",
};

const people = [
  { picture: RequestPicture, title: "Customers", text: "Homes and businesses separate their waste and request a pickup at a time that suits them." },
  { picture: CollectPicture, title: "Operators", text: "Operators visit the address, record the weight of each category and sort what they collected." },
  { picture: RecyclePicture, title: "The BinGo team", text: "We check each request, assign an operator, and choose the areas and recycling centers we work with." },
];

const promises = [
  { title: "Clear prices", text: "The price per kilogram is public. A later price change never alters a request you already sent." },
  { title: "Honest records", text: "We write down what could be recycled and also what could not." },
  { title: "Your data stays yours", text: "Only you, your assigned operator and our admins can see your request." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Recycling should be as easy as taking out the bin" text="BinGo connects the people who have waste with the people who can recycle it." />

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Why we do this</h2>
          <div className="max-w-2xl space-y-4 text-lg text-pretty">
            <p>
              A lot of what we throw away still has a use. Paper, glass, metal and plastic can become
              new products, and kitchen waste can become compost. Mixed together in one bag, most of
              that value is lost.
            </p>
            <p>
              Many people would happily separate their waste if someone came to collect it. BinGo is
              that someone: you keep each kind apart, and we take care of the pickup, the weighing and
              the recycling.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-secondary">
        <SectionHeading title="Who makes it work" />
        <ul className="grid gap-6 md:grid-cols-3">
          {people.map(({ picture: Picture, title, text }) => (
            <li key={title} className="overflow-hidden rounded-2xl border bg-card">
              <div className="h-48 border-b bg-muted p-4">
                <Picture />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-primary text-primary-foreground">
        <SectionHeading title="What you can expect from us" />
        <dl className="grid gap-8 md:grid-cols-3">
          {promises.map(({ title, text }) => (
            <div key={title}>
              <dt className="font-heading text-xl font-bold">{title}</dt>
              <dd className="mt-2 text-white">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHeading title="Have something to recycle?" text="Tell us what it is and when to come." className="mb-6" />
        <div className="flex flex-wrap gap-3">
          <RequestPickupButton />
          <LinkButton href="/waste-categories" variant="outline" size="lg">
            See waste categories
          </LinkButton>
        </div>
      </Section>
    </>
  );
}
