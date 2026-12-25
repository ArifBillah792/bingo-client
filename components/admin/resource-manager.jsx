"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { DetailsDialog } from "@/components/admin/details-dialog";
import { ListPagination } from "@/components/admin/list-pagination";
import { ListToolbar } from "@/components/admin/list-toolbar";
import { ResourceFormDialog } from "@/components/admin/resource-form-dialog";
import { ResourceTable, TableSkeleton } from "@/components/admin/resource-table";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { useList } from "@/lib/use-list";

// The whole admin page for one kind of item: list, form, details and confirmations.
// "resource" describes what is different, see category-manager.jsx.
export function ResourceManager({ resource }) {
  const { path, title, description, singular, plural } = resource;
  const list = useList(path);
  const [dialog, setDialog] = useState(null); // { type, item }
  const [message, setMessage] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const closeDialog = () => setDialog(null);

  function openDialog(type, item) {
    setMessage(null);
    setDialog({ type, item });
  }

  // After every successful change: close, say what happened, load the list again
  function finish(text) {
    setDialog(null);
    setMessage({ type: "success", text });
    list.reload();
  }

  async function setActive(item, isActive) {
    await apiFetch(`${path}/${item._id}`, {
      method: "PATCH",
      body: JSON.stringify({ isActive }),
    });
    finish(`${item.name} is now ${isActive ? "active" : "inactive"}.`);
  }

  async function deleteItem(item) {
    await apiFetch(`${path}/${item._id}`, { method: "DELETE" });
    finish(`${item.name} was deleted.`);
  }

  async function handleAction(type, item) {
    if (type !== "activate") return openDialog(type, item);

    // Activating is safe, so it needs no confirmation
    setMessage(null);
    setBusyId(item._id);
    try {
      await setActive(item, true);
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setBusyId(null);
    }
  }

  const isFiltered = list.query.search !== "" || list.query.status !== "all";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
          <p className="mt-1 text-muted-foreground">{description}</p>
        </div>
        <Button onClick={() => openDialog("create")}>
          <Plus /> Add {singular}
        </Button>
      </div>

      <FormMessage message={message} />
      <ListToolbar
        query={list.query}
        setFilter={list.setFilter}
        placeholder={resource.searchPlaceholder}
      />

      <div className="overflow-hidden rounded-xl border bg-card">
        {list.loading ? (
          <TableSkeleton />
        ) : list.error ? (
          <div role="alert" className="space-y-3 p-10 text-center">
            <p className="text-destructive">{list.error}</p>
            <Button variant="outline" onClick={list.reload}>
              Try again
            </Button>
          </div>
        ) : list.items.length === 0 ? (
          <p className="p-10 text-center text-muted-foreground">
            {isFiltered ? `No ${plural} match your search.` : `No ${plural} yet. Add the first one.`}
          </p>
        ) : (
          <ResourceTable
            columns={resource.columns}
            items={list.items}
            busyId={busyId}
            onAction={handleAction}
          />
        )}
      </div>

      {!list.loading && list.items.length > 0 && (
        <ListPagination meta={list.meta} onPageChange={(page) => list.setFilter({ page })} />
      )}

      {(dialog?.type === "create" || dialog?.type === "edit") && (
        <ResourceFormDialog
          resource={resource}
          item={dialog.item}
          onClose={closeDialog}
          onSaved={finish}
        />
      )}
      {dialog?.type === "view" && (
        <DetailsDialog
          item={dialog.item}
          rows={resource.getDetails(dialog.item)}
          image={resource.renderImage?.(dialog.item)}
          extra={resource.renderExtra?.(dialog.item, openDialog)}
          onClose={closeDialog}
        />
      )}
      {/* A dialog that only one kind of item has, see operator-manager.jsx */}
      {dialog?.type === "extra" && (
        <resource.ExtraDialog item={dialog.item} onSaved={finish} onClose={closeDialog} />
      )}
      {dialog?.type === "deactivate" && (
        <ConfirmDialog
          title={`Deactivate ${dialog.item.name}?`}
          description={resource.deactivateText}
          confirmLabel="Deactivate"
          onConfirm={() => setActive(dialog.item, false)}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === "delete" && (
        <ConfirmDialog
          title={`Delete ${dialog.item.name}?`}
          description="This cannot be undone."
          confirmLabel="Delete"
          onConfirm={() => deleteItem(dialog.item)}
          onClose={closeDialog}
        />
      )}
    </div>
  );
}
