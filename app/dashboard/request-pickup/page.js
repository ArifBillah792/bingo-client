import { Truck } from "@/components/illustrations/truck";
import { LinkButton } from "@/components/link-button";
import { Card, CardContent } from "@/components/ui/card";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Request pickup" };

// Placeholder. The request form replaces it in Phase 5.
export default async function RequestPickupPage() {
  await requireRole("customer");

  return (
    <>
      <h1 className="text-2xl font-bold">Request pickup</h1>
      <Card className="mt-6">
        <CardContent className="flex flex-col items-center py-10 text-center">
          <Truck className="w-48" />
          <h2 className="mt-6 text-xl font-bold">The pickup form is almost ready</h2>
          <p className="mt-2 max-w-md text-base text-muted-foreground">
            Soon you can choose your waste, address and pickup time here. Until then, see what we
            collect and what it costs.
          </p>
          <LinkButton href="/waste-categories" size="lg" className="mt-6">
            See waste categories
          </LinkButton>
        </CardContent>
      </Card>
    </>
  );
}
