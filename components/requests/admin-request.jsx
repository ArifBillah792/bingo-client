"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { TextareaField } from "@/components/admin/textarea-field";
import { AdminPayments } from "@/components/payments/admin-payments";
import { ActionDialog } from "@/components/requests/action-dialog";
import { AssignDialog } from "@/components/requests/assign-dialog";
import {
  CustomerSection,
  RequestDetails,
  RequestLoadState,
} from "@/components/requests/request-details";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { isBeforeCollection } from "@/lib/request-status";
import { rejectSchema } from "@/lib/request-schemas";
import { showSuccess } from "@/lib/toast";
import { useRequest } from "@/lib/use-request";

const listPath = "/admin/requests";

export function AdminRequest({ id }) {
  const { request, setRequest, error, reload } = useRequest(`/admin/requests/${id}`);
  const [dialog, setDialog] = useState(null); // "approve", "reassign", "reject" or "cancel"

  if (!request) return <RequestLoadState error={error} onRetry={reload} listPath={listPath} />;

  const { status } = request;

  // The status may have changed while the dialog was open, so load it again
  function closeDialog() {
    setDialog(null);
    reload();
  }

  // Every action works the same way. If it fails, the dialog shows a toast and stays open.
  async function runAction(action, body, text) {
    const { data } = await apiFetch(`/admin/requests/${id}/${action}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    setRequest(data);
    setDialog(null);
    showSuccess(text);
  }

  const actions = isBeforeCollection(status) && (
    <>
      {status === "REQUESTED" ? (
        <Button onClick={() => setDialog("approve")}>Approve</Button>
      ) : (
        <Button variant="outline" onClick={() => setDialog("reassign")}>
          Change operator
        </Button>
      )}
      <Button variant="destructive" onClick={() => setDialog("reject")}>
        Reject
      </Button>
      <Button variant="destructive" onClick={() => setDialog("cancel")}>
        Cancel request
      </Button>
    </>
  );

  return (
    <>
      <RequestDetails request={request} listPath={listPath} actions={actions}>
        <CustomerSection customer={request.customer} />
        {/* finalFee exists only after collection. Before that nobody can pay. */}
        {request.finalFee !== undefined && <AdminPayments requestId={id} />}
      </RequestDetails>

      {dialog === "approve" && (
        <AssignDialog
          title={`Approve ${request.requestNumber}`}
          description="Choose who collects this waste. The operator confirms the pickup date next."
          submitLabel="Approve"
          onAssign={(operatorId) =>
            runAction("approve", { operatorId }, "The request was approved.")
          }
          onClose={closeDialog}
        />
      )}
      {dialog === "reassign" && (
        <AssignDialog
          title="Change operator"
          description={`${request.operator?.name ?? "The operator"} will no longer have this request. The status stays the same.`}
          submitLabel="Change operator"
          currentId={request.operatorId}
          onAssign={(operatorId) =>
            runAction("reassign", { operatorId }, "The request has a new operator.")
          }
          onClose={closeDialog}
        />
      )}
      {dialog === "reject" && (
        <ActionDialog
          title={`Reject ${request.requestNumber}?`}
          description="The customer will see your reason. This cannot be undone."
          submitLabel="Reject request"
          submitVariant="destructive"
          schema={rejectSchema}
          onSubmit={(values) => runAction("reject", values, "The request was rejected.")}
          onClose={closeDialog}
        >
          {(errors) => (
            <TextareaField name="reason" label="Reason" maxLength={500} error={errors.reason?.[0]} />
          )}
        </ActionDialog>
      )}
      {dialog === "cancel" && (
        <ConfirmDialog
          title={`Cancel ${request.requestNumber}?`}
          description="No pickup will happen. This cannot be undone."
          confirmLabel="Cancel request"
          closeLabel="Keep request"
          onConfirm={() => runAction("cancel", {}, "The request was cancelled.")}
          onClose={closeDialog}
        />
      )}
    </>
  );
}
