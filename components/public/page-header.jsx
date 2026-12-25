import { Truck } from "@/components/illustrations/truck";
import { PauseOffScreen } from "@/components/public/pause-off-screen";
import { Container } from "@/components/public/section";

// Yellow top band of the inner pages, with the same truck and road as the home page
export function PageHeader({ title, text }) {
  return (
    <PauseOffScreen>
      {/* header-scene and the scene-* classes are in globals.css */}
      <section className="header-scene overflow-hidden bg-accent text-accent-foreground">
        <Container className="grid items-end gap-6 pt-12 md:grid-cols-[1.6fr_1fr] md:pt-16">
          <div className="md:pb-14">
            <h1 className="text-4xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-4 max-w-xl text-lg text-pretty">{text}</p>
          </div>
          <Truck animated className="-mb-1.5 w-52 justify-self-end md:w-full md:max-w-80" />
        </Container>
        <div className="relative h-5 overflow-hidden bg-foreground">
          <div className="scene-road" />
        </div>
      </section>
    </PauseOffScreen>
  );
}
