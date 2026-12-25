"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { FormMessage } from "@/components/auth/form-message";
import { CollectDialog, FeeDialog, ScheduleDialog } from "@/components/requests/operator-dialogs";
import { RecyclingDialog } from "@/components/requests/recycling-dialog";
import {
  CustomerSection,
  RequestDetails,
  RequestLoadState,
  Section,
} from "@/components/requests/request-details";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { formatWeight } from "@/lib/format";
import { getRecyclingRows } from "@/lib/recycling";
import { useRequest } from "@/lib/use-request";

const listPath = "/operator/requests";

// What the operator can do in each status. PAID has its own section below. A status without a button only shows the text.
const nextSteps = {
  APPROVED: { text: "Agree on a pickup time with the customer.", button: "Confirm pickup date" },
  SCHEDULED: { text: "Collect the waste and weigh each category.", button: "Record collection" },
  COLLECTED: { text: "Check the final fee before the customer pays.", button: "Review final fee" },
  AWAITING_PAYMENT: { text: "Waiting for the customer to pay. You have nothing to do now." },
};

// After the payment: one button for each category, and at the end one to complete
function RecyclingStep({ request, onRecord, onComplete }) {
  const pending = getRecyclingRows(request).filter((row) => row.status === "PENDING");

  if (pending.length === 0) {
    return (
      <Section title="Next step">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p>Every category is processed. You can complete the request now.</p>
          <Button onClick={onComplete}>Complete request</Button>
        </div>
      </Section>
    );
  }
  return (
    <Section title="Next step">
      <p>The customer has paid. Record how the waste of each category was sorted.</p>
      <ul className="mt-3 divide-y">
        {pending.map((item) => (
          <li key={item.categoryId} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <p className="min-w-0 wrap-anywhere">
              <span className="font-medium">{item.categoryName}</span>{" "}
              <span className="text-muted-foreground">({formatWeight(item.actualWeight)})</span>
            </p>
            <Button
              variant="outline"
              aria-label={`Record ${item.categoryName}`}
              onClick={() => onRecord(item)}
            >
              Record
            </Button>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function OperatorRequest({ id }) {
  const { request, setRequest, error, reload } = useRequest(`/operator/requests/${id}`);
  const [isOpen, setIsOpen] = useState(false);
  const [recyclingItem, setRecyclingItem] = useState(null); // the category that is being recorded
  const [message, setMessage] = useState(null);

  if (!request) return <RequestLoadState error={error} onRetry={reload} listPath={listPath} />;

  const { status } = request;
  const nextStep = nextSteps[status];

  function openDialog() {
    setMessage(null);
    setIsOpen(true);
  }

  function openRecycling(item) {
    setMessage(null);
    setRecyclingItem(item);
  }

  // The status may have changed while the dialog was open, so load it again
  function closeDialog() {
    setIsOpen(false);
    setRecyclingItem(null);
    reload();
  }

  // Every action works the same way. If it fails, the dialog shows the error.
  async function send(method, path, body, text) {
    const { data } = await apiFetch(path, { method, body: JSON.stringify(body) });
    setRequest(data);
    setIsOpen(false);
    setRecyclingItem(null);
    setMessage({ type: "success", text });
  }

  const runAction = (action, body, text) =>
    send("PATCH", `/operator/requests/${id}/${action}`, body, text);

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
        {status === "PAID" && (
          <RecyclingStep request={request} onRecord={openRecycling} onComplete={openDialog} />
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
      {recyclingItem && status === "PAID" && (
        <RecyclingDialog
          item={recyclingItem}
          onSave={(values) =>
            send(
              "POST",
              `/operator/recycling/${id}/records`,
              values,
              `${recyclingItem.categoryName} is processed.`
            )
          }
          onClose={closeDialog}
        />
      )}
      {isOpen && status === "PAID" && (
        <ConfirmDialog
          title={`Complete ${request.requestNumber}?`}
          description="The customer gets a message and sees the recycling summary. This cannot be undone."
          confirmLabel="Complete request"
          onConfirm={() =>
            send("PATCH", `/operator/recycling/${id}/complete`, {}, "The request is completed.")
          }
          onClose={closeDialog}
        />
      )}
    </>
  );
}
