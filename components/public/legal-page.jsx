import { Container } from "@/components/public/section";
import { site } from "@/lib/site";

// Shared by the Privacy Policy and the Terms.
// sections: [{ title, text, points? }]
export function LegalPage({ title, intro, updated, sections }) {
  return (
    <Container className="max-w-3xl py-12 lg:py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-3 text-muted-foreground">Last updated: {updated}</p>
      <p className="mt-6 text-lg">{intro}</p>

      {sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-2xl font-bold">{section.title}</h2>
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

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Contact us</h2>
        <p className="mt-3 leading-relaxed">
          Questions about this page? Write to{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-primary underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      </section>
    </Container>
  );
}
