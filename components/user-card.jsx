import { Logo } from "@/components/logo";
import { LogoutButton } from "@/components/logout-button";
import { Card, CardContent } from "@/components/ui/card";

// Temporary dashboard content. The real dashboards replace it in later phases.
export function UserCard({ user }) {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-10">
      <Logo className="mb-8" />
      <Card>
        <CardContent className="space-y-5 py-2">
          <div>
            <h1 className="text-2xl font-bold break-words">{user.name}</h1>
            <p className="mt-2 inline-block rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground capitalize">
              {user.role}
            </p>
          </div>
          <LogoutButton />
        </CardContent>
      </Card>
    </main>
  );
}
