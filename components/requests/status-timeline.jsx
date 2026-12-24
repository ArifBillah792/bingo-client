import { Check, X } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { requestFlow, requestStatuses } from "@/lib/request-status";
import { cn } from "@/lib/utils";

// Finished steps come from the history. The steps after them are still to come.
export function StatusTimeline({ request }) {
  const { status, statusHistory } = request;
  const isStopped = status === "REJECTED" || status === "CANCELLED";
  const nextSteps = isStopped ? [] : requestFlow.slice(requestFlow.indexOf(status) + 1);

  const steps = [...statusHistory, ...nextSteps.map((status) => ({ status }))];

  return (
    <ol>
      {steps.map((step, index) => {
        const isDone = Boolean(step.at);
        const isStop = step.status === "REJECTED" || step.status === "CANCELLED";
        const Icon = isStop ? X : Check;

        return (
          <li key={step.status} className="relative flex gap-3 pb-5 last:pb-0">
            {index < steps.length - 1 && (
              <span aria-hidden="true" className="absolute top-7 bottom-0 left-3.5 w-px bg-border" />
            )}
            <span
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full border",
                isDone && "border-primary bg-primary text-primary-foreground",
                isStop && "border-destructive bg-destructive"
              )}
            >
              {isDone && <Icon aria-hidden="true" className="size-4" />}
            </span>
            <div className={cn("min-w-0 pt-1", !isDone && "text-muted-foreground")}>
              <p className="font-medium">
                {requestStatuses[step.status].label}
                {!isDone && <span className="sr-only"> (not yet)</span>}
              </p>
              {isDone && (
                <p className="text-muted-foreground">
                  {requestStatuses[step.status].text}
                  {step.status === "CANCELLED" && `. Cancelled by ${step.by}`}
                  <br />
                  {formatDateTime(step.at)}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
