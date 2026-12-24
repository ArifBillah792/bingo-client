import { Card, CardContent } from "@/components/ui/card";

// Temporary dashboard content. The real dashboards replace it in later phases.
export function UserCard({ user }) {
  return (
    <Card>
      <CardContent className="py-2">
        <h1 className="text-2xl font-bold break-words">Welcome, {user.name}</h1>
        <p className="mt-2 text-muted-foreground">Your summary and charts will appear here.</p>
      </CardContent>
    </Card>
  );
}
