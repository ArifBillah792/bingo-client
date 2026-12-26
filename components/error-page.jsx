import Link from "next/link";
import { Truck } from "@/components/illustrations/truck";
import { Logo } from "@/components/logo";
import { Container } from "@/components/public/section";

// Frame of the 404, 500, unauthorized and access denied pages.
// children: the buttons that lead the user back
export function ErrorPage({ code, title, text, children }) {
  return (
    <div className="flex flex-1 flex-col bg-accent text-accent-foreground">
      <Container className="pt-6">
        <Link
          href="/"
          aria-label="BinGo home"
          className="inline-block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          <Logo className="text-foreground" />
        </Link>
      </Container>

      <main className="flex flex-1 items-center">
        <Container className="py-10">
          <p
            aria-hidden="true"
            className="font-heading text-8xl leading-none font-extrabold tracking-tight text-primary sm:text-9xl"
          >
            {code}
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-pretty">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        </Container>
      </main>

      {/* The truck of the other pages, but parked */}
      <Container>
        <Truck className="-mb-1.5 ml-auto w-44 sm:w-64" />
      </Container>
      <div className="relative h-5 overflow-hidden bg-foreground">
        <div className="scene-road" />
      </div>
    </div>
  );
}
