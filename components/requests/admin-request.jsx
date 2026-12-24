"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { TextareaField } from "@/components/admin/textarea-field";
import { FormMessage } from "@/components/auth/form-message";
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
import { useRequest } from "@/lib/use-request";

const listPath = "/admin/requests";

export function AdminRequest({ id }) {
  const { request, setRequest, error, reload } = useRequest(`/admin/requests/${id}`);
  const [dialog, setDialog] = useState(null); // "approve", "reassign", "reject" or "cancel"
  const [message, setMessage] = useState(null);

  if (!request) return <RequestLoadState error={error} onRetry={reload} listPath={listPath} />;

  const { status } = request;

  function openDialog(type) {
    setMessage(null);
    setDialog(type);
  }

  // The status may have changed while the dialog was open, so load it again
  function closeDialog() {
    setDialog(null);
    reload();
  }

  // Every action works the same way. If it fails, the dialog shows the error.
  async function runAction(action, body, text) {
    const { data } = await apiFetch(`/admin/requests/${id}/${action}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    setRequest(data);
    setDialog(null);
    setMessage({ type: "success", text });
  }

  const actions = isBeforeCollection(status) && (
    <>
      {status === "REQUESTED" ? (
        <Button onClick={() => openDialog("approve")}>Approve</Button>
      ) : (
        <Button variant="outline" onClick={() => openDialog("reassign")}>
          Change operator
        </Button>
      )}
      <Button variant="destructive" onClick={() => openDialog("reject")}>
        Reject
      </Button>
      <Button variant="destructive" onClick={() => openDialog("cancel")}>
        Cancel request
      </Button>
    </>
  );

  return (
    <>
      <div className="mb-5 empty:hidden">
        <FormMessage message={message} />
      </div>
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
          onSubmit={(values) => {
            const result = rejectSchema.safeParse(values);
            if (!result.success) throw new Error(result.error.issues[0].message);
            return runAction("reject", result.data, "The request was rejected.");
          }}
          onClose={closeDialog}
        >
          <TextareaField name="reason" label="Reason" maxLength={500} />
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
