import { StatusBadge } from "@/components/admin/status-badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const formatDate = (value) => new Date(value).toLocaleDateString("en-GB", { dateStyle: "medium" });

// Read-only details. rows: [[label, value], ...]. image and extra are optional.
export function DetailsDialog({ item, rows, image, extra, onClose }) {
  const allRows = [
    ...rows,
    ["Status", <StatusBadge key="status" isActive={item.isActive} />],
    ["Created", formatDate(item.createdAt)],
    ["Last updated", formatDate(item.updatedAt)],
  ];

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="pr-8 text-xl break-words">{item.name}</DialogTitle>
          <DialogDescription className="sr-only">Details</DialogDescription>
        </DialogHeader>
        {image}
        <dl className="space-y-3">
          {allRows.map(([label, value]) => (
            <div key={label} className="grid gap-1 sm:grid-cols-[8rem_1fr]">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="min-w-0 break-words">{value}</dd>
            </div>
          ))}
        </dl>
        {extra}
      </DialogContent>
    </Dialog>
  );
}
