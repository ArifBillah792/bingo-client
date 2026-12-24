"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { FormMessage } from "@/components/auth/form-message";
import { PaymentSection } from "@/components/payments/payment-section";
import { RequestDetails, RequestLoadState } from "@/components/requests/request-details";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { isBeforeCollection } from "@/lib/request-status";
import { useRequest } from "@/lib/use-request";

const listPath = "/dashboard/requests";

export function CustomerRequest({ id }) {
  const { request, setRequest, error, reload } = useRequest(`/requests/${id}`);
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState(null);

  if (!request) return <RequestLoadState error={error} onRetry={reload} listPath={listPath} />;

  async function cancelRequest() {
    const { data } = await apiFetch(`/requests/${id}/cancel`, { method: "PATCH" });
    setRequest(data);
    setConfirming(false);
    setMessage({ type: "success", text: "Your request was cancelled." });
  }

  // The status may have changed while the dialog was open, so load it again
  function closeDialog() {
    setConfirming(false);
    reload();
  }

  return (
    <>
      <div className="mb-5 empty:hidden">
        <FormMessage message={message} />
      </div>
      <RequestDetails
        request={request}
        listPath={listPath}
        actions={
          isBeforeCollection(request.status) && (
            <Button variant="destructive" onClick={() => setConfirming(true)}>
              Cancel request
            </Button>
          )
        }
      >
        {request.status === "AWAITING_PAYMENT" && <PaymentSection request={request} />}
      </RequestDetails>
      {confirming && (
        <ConfirmDialog
          title={`Cancel ${request.requestNumber}?`}
          description="No pickup will happen. This cannot be undone, but you can make a new request."
          confirmLabel="Cancel request"
          closeLabel="Keep request"
          onConfirm={cancelRequest}
          onClose={closeDialog}
        />
      )}
    </>
  );
}
