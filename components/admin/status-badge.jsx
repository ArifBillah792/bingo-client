import { Badge } from "@/components/ui/badge";

export function StatusBadge({ isActive }) {
  return isActive ? (
    <Badge className="bg-primary/10 text-primary">Active</Badge>
  ) : (
    <Badge variant="outline" className="text-muted-foreground">Inactive</Badge>
  );
}
