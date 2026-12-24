"use client";

import { useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { CollectDialog, FeeDialog, ScheduleDialog } from "@/components/requests/operator-dialogs";
import {
  CustomerSection,
  RequestDetails,
  RequestLoadState,
  Section,
} from "@/components/requests/request-details";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { useRequest } from "@/lib/use-request";

const listPath = "/operator/requests";

// What the operator can do in each status. A status without a button only shows the text.
const nextSteps = {
  APPROVED: { text: "Agree on a pickup time with the customer.", button: "Confirm pickup date" },
  SCHEDULED: { text: "Collect the waste and weigh each category.", button: "Record collection" },
  COLLECTED: { text: "Check the final fee before the customer pays.", button: "Review final fee" },
  AWAITING_PAYMENT: { text: "Waiting for the customer to pay. You have nothing to do now." },
  PAID: { text: "The customer has paid." },
};

export function OperatorRequest({ id }) {
  const { request, setRequest, error, reload } = useRequest(`/operator/requests/${id}`);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(null);

  if (!request) return <RequestLoadState error={error} onRetry={reload} listPath={listPath} />;

  const { status } = request;
  const nextStep = nextSteps[status];

  function openDialog() {
    setMessage(null);
    setIsOpen(true);
  }

  // The status may have changed while the dialog was open, so load it again
  function closeDialog() {
    setIsOpen(false);
    reload();
  }

  // Every action works the same way. If it fails, the dialog shows the error.
  async function runAction(action, body, text) {
    const { data } = await apiFetch(`/operator/requests/${id}/${action}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    setRequest(data);
    setIsOpen(false);
    setMessage({ type: "success", text });
  }

  return (
    <>
      <div className="mb-5 empty:hidden">
        <FormMessage message={message} />
      </div>
      <RequestDetails request={request} listPath={listPath}>
        {nextStep && (
          <Section title="Next step">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p>{nextStep.text}</p>
              {nextStep.button && <Button onClick={openDialog}>{nextStep.button}</Button>}
            </div>
          </Section>
        )}
        <CustomerSection customer={request.customer} />
      </RequestDetails>

      {/* The status decides which dialog opens, so only the next step is possible */}
      {isOpen && status === "APPROVED" && (
        <ScheduleDialog
          pickup={request.pickup}
          onSave={(values) => runAction("schedule", values, "The pickup date was confirmed.")}
          onClose={closeDialog}
        />
      )}
      {isOpen && status === "SCHEDULED" && (
        <CollectDialog
          items={request.items}
          onSave={(values) =>
            runAction("collect", values, "The collection was saved. Now check the final fee.")
          }
          onClose={closeDialog}
        />
      )}
      {isOpen && status === "COLLECTED" && (
        <FeeDialog
          request={request}
          onSave={() => runAction("confirm-fee", {}, "The fee was confirmed. The customer can pay now.")}
          onClose={closeDialog}
        />
      )}
    </>
  );
}
