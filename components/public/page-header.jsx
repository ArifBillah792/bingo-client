import { Truck } from "@/components/illustrations/truck";
import { Container } from "@/components/public/section";

// Yellow top band of the inner pages, with the same truck and road as the home page
export function PageHeader({ title, text }) {
  return (
    <section className="overflow-hidden border-b-20 border-foreground bg-accent text-accent-foreground">
      <Container className="grid items-end gap-6 pt-12 md:grid-cols-[1.6fr_1fr] md:pt-16">
        <div className="md:pb-14">
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg text-pretty">{text}</p>
        </div>
        <Truck className="-mb-1.5 w-52 justify-self-end md:w-full md:max-w-80" />
      </Container>
    </section>
  );
}
