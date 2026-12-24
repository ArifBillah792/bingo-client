import { Card, CardContent } from "@/components/ui/card";

// Read only. Operators and admins use it, customers have profile-form.jsx.
export function ProfileCard({ user }) {
  const rows = [
    ["Full name", user.name],
    ["Email", user.email],
    ["Phone", user.phone || "Not added yet"],
    ["Account type", user.role],
  ];

  return (
    <>
      <h1 className="text-2xl font-bold">Profile</h1>
      <Card className="mt-6 max-w-2xl py-0">
        <CardContent>
          <dl className="divide-y">
            {rows.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className={`font-medium break-words sm:col-span-2 ${label === "Account type" ? "capitalize" : ""}`}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </>
  );
}
