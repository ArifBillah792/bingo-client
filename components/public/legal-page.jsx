import { Band } from "@/components/public/band";
import { Container } from "@/components/public/section";
import { site } from "@/lib/site";

// Shared by the Privacy Policy and the Terms.
// sections: [{ title, text, points? }]
export function LegalPage({ title, intro, updated, sections }) {
  return (
    <>
      <header className="tone-yellow bg-tone-soft pt-12 pb-28 lg:pt-16 lg:pb-40">
        <Container className="max-w-4xl">
          <h1 className="text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 text-muted-foreground">Last updated: {updated}</p>
          <p className="mt-4 text-lg">{intro}</p>
        </Container>
      </header>

      <Band color="paper" edge="wave" className="pt-2 pb-20 lg:pt-4 lg:pb-28">
        <div className="mx-auto max-w-4xl space-y-4">
      {sections.map((section) => (
        <section key={section.title} className="rounded-3xl bg-card p-5 sm:p-8">
          <h2 className="text-2xl font-extrabold">{section.title}</h2>
          <p className="mt-3 leading-relaxed">{section.text}</p>
          {section.points && (
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed marker:text-primary">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="rounded-3xl bg-card p-5 sm:p-8">
        <h2 className="text-2xl font-extrabold">Contact us</h2>
        <p className="mt-3 leading-relaxed">
          Questions about this page? Write to{" "}
          <a href={`mailto:${site.email}`} className="rounded-sm font-medium text-primary underline underline-offset-4 outline-none transition-calm hover:text-primary-hover focus-visible:ring-3 focus-visible:ring-ring">
            {site.email}
          </a>
          .
        </p>
      </section>
        </div>
      </Band>
    </>
  );
}
