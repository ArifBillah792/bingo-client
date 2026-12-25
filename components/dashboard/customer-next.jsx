import { NextCard } from "@/components/dashboard/next-card";
import { LinkButton } from "@/components/link-button";
import { PayButton } from "@/components/payments/pay-button";
import { formatDay, formatPrice } from "@/lib/format";
import { getGreeting, isSlotOver } from "@/lib/pickup";
import { requestFlow, requestStatuses } from "@/lib/request-status";
import { requestPickupPath } from "@/lib/roles";
import { cn } from "@/lib/utils";

function getPaymentText({ requestNumber, paymentStatus, finalFee, isPaymentInReview }) {
  const fee = formatPrice(finalFee);
  if (isPaymentInReview) {
    return `Our team is checking your payment for ${requestNumber}. You do not need to pay again now.`;
  }
  if (paymentStatus === "PENDING") {
    return `We have no result yet for your payment of ${fee} for ${requestNumber}. If you did not finish it, pay again.`;
  }
  if (paymentStatus === "FAILED") {
    return `Your last payment for ${requestNumber} was not completed. The fee is ${fee}.`;
  }
  return `The final fee of ${requestNumber} is ${fee}. You can pay it now.`;
}

function getScheduleText({ requestNumber, schedule: { date, slot } }) {
  const time = `${formatDay(date)}, ${slot}`;
  return isSlotOver(date, slot)
    ? `The pickup of ${requestNumber} was planned for ${time}. The operator has not saved the weights yet.`
    : `The pickup of ${requestNumber} is on ${time}. Please keep your waste ready.`;
}

function getText(request) {
  const number = request.requestNumber;
  switch (request.status) {
    case "AWAITING_PAYMENT":
      return getPaymentText(request);
    case "SCHEDULED":
      return getScheduleText(request);
    case "COLLECTED":
      return `The waste of ${number} is weighed. The operator is checking the final fee.`;
    case "APPROVED":
      return `${number} is approved. Next, the operator confirms the pickup date.`;
    case "REQUESTED":
      return `${number} is waiting for approval from our team.`;
    case "PAID":
      return `${number} is paid. Next, the operator sorts your waste.`;
  }
}

// One small bar for each status of the normal way. The text below says the same in words.
function Progress({ status }) {
  const step = requestFlow.indexOf(status) + 1;
  return (
    <div className="mt-3 max-w-md">
      <div aria-hidden="true" className="flex gap-1">
        {requestFlow.map((name, index) => (
          <span
            key={name}
            className={cn("h-1.5 flex-1 rounded-full", index < step ? "bg-primary" : "bg-primary/20")}
          />
        ))}
      </div>
      <p className="mt-1.5 text-xs text-muted-foreground">
        Step {step} of {requestFlow.length}: {requestStatuses[status].label}
      </p>
    </div>
  );
}

function NextButton({ request }) {
  if (request.isPaymentInReview) {
    return <LinkButton href="/dashboard/payments">View payments</LinkButton>;
  }
  if (request.status === "AWAITING_PAYMENT") {
    return (
      <PayButton
        requestId={request._id}
        label={request.paymentStatus === "UNPAID" ? "Pay now" : "Pay again"}
      />
    );
  }
  return <LinkButton href={`/dashboard/requests/${request._id}`}>View request</LinkButton>;
}

// request: the most important active request, chosen by the server, or null
export function CustomerNext({ name, request }) {
  return (
    <NextCard title={`${getGreeting()}, ${name}`}>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        {request ? (
          <>
            <div className="w-full min-w-0 sm:flex-1">
              <p className="wrap-anywhere">{getText(request)}</p>
              <Progress status={request.status} />
            </div>
            <NextButton request={request} />
          </>
        ) : (
          <>
            <p>You have no active pickup. Do you have waste to recycle? We can collect it from your door.</p>
            <LinkButton href={requestPickupPath}>Request pickup</LinkButton>
          </>
        )}
      </div>
    </NextCard>
  );
}
