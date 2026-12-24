import { Eye, Pencil, Power, PowerOff, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function ActionButton({ label, icon: Icon, ...props }) {
  return (
    <Button variant="ghost" size="icon" aria-label={label} title={label} {...props}>
      <Icon />
    </Button>
  );
}

// Grey rows while the data is loading
export function TableSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="space-y-3 p-4">
      {[1, 2, 3, 4, 5].map((row) => (
        <Skeleton key={row} className="h-11" />
      ))}
    </div>
  );
}

// columns: [{ label, render: (item) => ..., className }]
// onAction receives "view", "edit", "activate", "deactivate" or "delete"
export function ResourceTable({ columns, items, busyId, onAction }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column.label} className={column.className}>
              {column.label}
            </TableHead>
          ))}
          <TableHead className="hidden sm:table-cell">Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item._id}>
            {columns.map((column, index) => (
              <TableCell key={column.label} className={column.className}>
                {column.render(item)}
                {/* Phones have no status column, so show it under the name */}
                {index === 0 && (
                  <div className="mt-1 sm:hidden">
                    <StatusBadge isActive={item.isActive} />
                  </div>
                )}
              </TableCell>
            ))}
            <TableCell className="hidden sm:table-cell">
              <StatusBadge isActive={item.isActive} />
            </TableCell>
            <TableCell className="text-right">
              <ActionButton
                label={`View ${item.name}`}
                icon={Eye}
                onClick={() => onAction("view", item)}
              />
              <ActionButton
                label={`Edit ${item.name}`}
                icon={Pencil}
                onClick={() => onAction("edit", item)}
              />
              <ActionButton
                label={`${item.isActive ? "Deactivate" : "Activate"} ${item.name}`}
                icon={item.isActive ? PowerOff : Power}
                disabled={busyId === item._id}
                onClick={() => onAction(item.isActive ? "deactivate" : "activate", item)}
              />
              <ActionButton
                label={`Delete ${item.name}`}
                icon={Trash2}
                className="text-destructive"
                onClick={() => onAction("delete", item)}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
