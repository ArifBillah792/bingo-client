import { Handshake, LockKeyhole, Tag } from "lucide-react";
import { ApprovePicture, CollectPicture, PayPicture, RecyclePicture, RequestPicture } from "@/components/illustrations/steps";
import { LinkButton } from "@/components/link-button";
import { Band } from "@/components/public/band";
import { ColorCard } from "@/components/public/color-card";
import { PageHeader } from "@/components/public/page-header";
import { RequestPickupButton } from "@/components/public/request-pickup-button";
import { RoadSteps } from "@/components/public/road-steps";
import { SectionHeading } from "@/components/public/section";
import { outlineButton } from "@/lib/button-states";
import { tones } from "@/lib/tones";

export const metadata = {
  title: "About us",
  description: "Why BinGo exists and how customers, operators and our team work together.",
};

const process = [
  { title: "You keep it apart", text: "Homes and businesses separate their waste and request a pickup.", picture: <RequestPicture /> },
  { title: "We check it", text: "Our team reads each request and assigns an operator.", picture: <ApprovePicture /> },
  { title: "We visit and weigh", text: "The operator comes to the address and records every weight.", picture: <CollectPicture /> },
  { title: "You pay for that weight", text: "The fee is the recorded weight times the public price.", picture: <PayPicture /> },
  { title: "It gets a new use", text: "We sort the waste and send it to a recycling center.", picture: <RecyclePicture /> },
];

const people = [
  { picture: RequestPicture, title: "Customers", text: "Homes and businesses separate their waste and request a pickup at a time that suits them." },
  { picture: CollectPicture, title: "Operators", text: "Operators visit the address, record the weight of each category and sort what they collected." },
  { picture: RecyclePicture, title: "The BinGo team", text: "We check each request, assign an operator, and choose the areas and recycling centers we work with." },
];

const promises = [
  { icon: Tag, tone: "tone-green", title: "Clear prices", text: "The price per kilogram is public. A later price change never alters a request you already sent." },
  { icon: Handshake, tone: "tone-yellow", title: "Honest records", text: "We write down what could be recycled and also what could not." },
  { icon: LockKeyhole, tone: "tone-dark", title: "Your data stays yours", text: "Only you, your assigned operator and our admins can see your request." },
];

export default function AboutPage() {
  return (
    // overflow-x-clip cuts off the ends of the curved edges
    <div className="overflow-x-clip">
      <PageHeader title="Recycling should be as easy as taking out the bin" text="BinGo connects the people who have waste with the people who can recycle it." />

      <Band color="paper">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2 className="text-4xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-5xl">Why we do this</h2>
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
      </Band>

      <Band color="green" edge="swell" road>
        <SectionHeading title="Our process, along the road" text="Follow the truck from a full bin to a new use." />
        <RoadSteps steps={process} />
      </Band>

      <Band color="mint" edge="hill">
        <SectionHeading title="Who makes it work" />
        <ul className="grid gap-6 md:grid-cols-3">
          {people.map(({ picture: Picture, title, text }, index) => (
            <li key={title} className={`group rounded-3xl bg-card p-3 ${tones[index]}`}>
              <div className="h-52 rounded-2xl bg-tone-soft p-5">
                <div className="h-full transition-calm motion-safe:group-hover:-translate-y-1.5">
                  <Picture />
                </div>
              </div>
              <div className="p-3 pt-5">
                <h3 className="text-2xl font-extrabold">{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Band color="paper" edge="wave">
        <SectionHeading title="What you can expect from us" />
        <ul className="grid gap-5 md:grid-cols-3">
          {promises.map((promise) => (
            <ColorCard key={promise.title} {...promise} />
          ))}
        </ul>
      </Band>

      <Band color="cream" edge="hill" className="pb-20 lg:pb-28">
        <SectionHeading title="Have something to recycle?" text="Tell us what it is and when to come." className="mb-6" />
        <div className="flex flex-wrap gap-3">
          <RequestPickupButton />
          <LinkButton href="/waste-categories" variant="outline" size="lg" className={outlineButton}>
            See waste categories
          </LinkButton>
        </div>
      </Band>
    </div>
  );
}
