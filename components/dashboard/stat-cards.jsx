import { Card, CardContent } from "@/components/ui/card";

// The summary cards. cards: [{ label, value, note, icon }]
export function StatCards({ cards }) {
  return (
    <dl className="grid gap-3 min-[360px]:grid-cols-2 sm:gap-4 xl:grid-cols-3">
      {cards.map(({ label, value, note, icon: Icon }) => (
        <Card key={label} className="hover-calm">
          <CardContent className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <dt className="text-muted-foreground">{label}</dt>
              <dd>
                <p className="mt-1 text-xl font-semibold wrap-anywhere sm:text-2xl">{value}</p>
                {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
              </dd>
            </div>
            <Icon aria-hidden="true" className="hidden size-9 shrink-0 rounded-lg bg-primary/10 p-2 text-primary sm:block" />
          </CardContent>
        </Card>
      ))}
    </dl>
  );
}
