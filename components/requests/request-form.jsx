"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { FormMessage } from "@/components/auth/form-message";
import { Truck } from "@/components/illustrations/truck";
import { LinkButton } from "@/components/link-button";
import {
  CategoryStep,
  PickupStep,
  QuantityStep,
  ReviewStep,
} from "@/components/requests/request-form-steps";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { getTotalFee, minPayment } from "@/lib/pickup";
import { phoneSchema, pickupSchema, quantitySchema } from "@/lib/request-schemas";
import { cn } from "@/lib/utils";

const steps = ["Choose waste", "Weight", "Pickup", "Review"];

const emptyQuantity = { estimatedWeight: "", description: "", image: "" };
const emptyPickup = {
  address: "",
  areaId: "",
  preferredDate: "",
  preferredSlot: "",
  instructions: "",
};

// Empty optional fields are not sent to the API
const removeEmpty = (values) =>
  Object.fromEntries(Object.entries(values).filter(([, value]) => value !== ""));

// { name: "Plastic" } with a schema gives the error text of each field, or {} when all is fine
function getErrors(schema, values) {
  const result = schema.safeParse(values);
  return result.success ? {} : z.flattenError(result.error).fieldErrors;
}

function Progress({ step }) {
  return (
    <ol className="grid grid-cols-4 gap-2">
      {steps.map((name, index) => (
        <li
          key={name}
          aria-current={index === step ? "step" : undefined}
          className={cn(
            "border-t-4 pt-2 text-xs sm:text-sm",
            index <= step ? "border-primary font-medium" : "text-muted-foreground"
          )}
        >
          {index + 1}. {name}
        </li>
      ))}
    </ol>
  );
}

function RequestSent({ request, onRestart }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-xl border bg-card px-6 py-10 text-center">
      <Truck className="w-48" />
      <h1 className="mt-6 text-2xl font-bold">Your request was sent</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        Your request number is <strong className="text-foreground">{request.requestNumber}</strong> and
        the estimated fee is {formatPrice(request.estimatedFee)}. Our team will check it next.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <LinkButton href={`/dashboard/requests/${request._id}`}>View request</LinkButton>
        <Button variant="outline" onClick={onRestart}>
          Request another pickup
        </Button>
      </div>
    </div>
  );
}

// All typed values live here and not in the steps, so nothing is lost when the step changes
export function RequestForm({ categories, areas, needsPhone }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [quantities, setQuantities] = useState({}); // { categoryId: { estimatedWeight, ... } }
  const [pickup, setPickup] = useState(emptyPickup);
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [uploadCount, setUploadCount] = useState(0); // images that are uploading now
  const [sending, setSending] = useState(false);
  const [sentRequest, setSentRequest] = useState(null);

  // The chosen categories together with what was typed for them
  const items = categories
    .filter((category) => selectedIds.includes(category._id))
    .map((category) => ({ category, ...emptyQuantity, ...quantities[category._id] }));

  function toggleCategory(id) {
    setMessage(null);
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
  }

  function changeQuantity(id, changes) {
    setQuantities((old) => ({ ...old, [id]: { ...emptyQuantity, ...old[id], ...changes } }));
  }

  function goTo(newStep) {
    setErrors({});
    setMessage(null);
    setStep(newStep);
    window.scrollTo({ top: 0 });
  }

  // Returns true when the current step has no mistakes
  function checkStep() {
    let newErrors = {};
    if (step === 0 && items.length === 0) {
      setMessage({ type: "error", text: "Choose at least one category" });
      return false;
    }
    if (step === 1) {
      for (const item of items) {
        const itemErrors = getErrors(quantitySchema, item);
        if (Object.keys(itemErrors).length > 0) newErrors[item.category._id] = itemErrors;
      }
      const fee = getTotalFee(
        items.map((item) => ({
          weight: Number(item.estimatedWeight),
          unitPrice: item.category.pricePerKg,
        }))
      );
      if (Object.keys(newErrors).length === 0 && fee < minPayment) {
        setErrors({});
        setMessage({
          type: "error",
          text: `The estimated fee is ${formatPrice(fee)}, but an online payment must be at least ${formatPrice(minPayment)}. Add more waste to continue.`,
        });
        return false;
      }
    }
    // Step 3 is checked again before sending, because time may have passed since then
    if (step >= 2) {
      newErrors = {
        ...getErrors(pickupSchema, pickup),
        ...(needsPhone && getErrors(phoneSchema, { phone })),
      };
    }

    const isValid = Object.keys(newErrors).length === 0;
    if (!isValid && step === 3) goTo(2);
    setErrors(newErrors);
    return isValid;
  }

  async function sendRequest() {
    setMessage(null);
    setSending(true);
    try {
      if (needsPhone) {
        await apiFetch("/me", { method: "PATCH", body: JSON.stringify(phoneSchema.parse({ phone })) });
      }
      // Only ids and weights. The server adds names, prices and the fee.
      const { data } = await apiFetch("/requests", {
        method: "POST",
        body: JSON.stringify({
          items: items.map(({ category, ...item }) => ({
            categoryId: category._id,
            ...removeEmpty(quantitySchema.parse(item)),
          })),
          pickup: removeEmpty(pickupSchema.parse(pickup)),
        }),
      });
      setSentRequest(data);
      window.scrollTo({ top: 0 });
      router.refresh(); // the phone number is saved now, so do not ask for it again
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setSending(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);
    if (!checkStep()) return;
    if (step < 3) goTo(step + 1);
    else sendRequest();
  }

  function restart() {
    setSentRequest(null);
    setSelectedIds([]);
    setQuantities({});
    setPickup(emptyPickup);
    goTo(0);
  }

  if (sentRequest) return <RequestSent request={sentRequest} onRestart={restart} />;

  const uploading = uploadCount > 0;
  const area = areas.find((area) => area._id === pickup.areaId);

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Request pickup</h1>
      <Progress step={step} />

      {step === 0 && (
        <CategoryStep categories={categories} selectedIds={selectedIds} onToggle={toggleCategory} />
      )}
      {step === 1 && (
        <QuantityStep
          items={items}
          errors={errors}
          onChange={changeQuantity}
          onUploading={(started) => setUploadCount((count) => count + (started ? 1 : -1))}
        />
      )}
      {step === 2 && (
        <PickupStep
          pickup={pickup}
          areas={areas}
          errors={errors}
          onChange={(changes) => setPickup((old) => ({ ...old, ...changes }))}
          phone={needsPhone ? phone : undefined}
          onPhoneChange={setPhone}
        />
      )}
      {step === 3 && <ReviewStep items={items} pickup={pickup} area={area} />}

      <FormMessage message={message} />

      <div className="flex justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => goTo(step - 1)}
          disabled={step === 0 || uploading || sending}
        >
          Back
        </Button>
        <Button
          type="submit"
          size="lg"
          disabled={uploading || sending}
          // detail counts fast clicks. A double click on "Next" must not also send the request.
          onClick={(event) => event.detail > 1 && event.preventDefault()}
        >
          {uploading
            ? "Uploading image..."
            : sending
              ? "Sending..."
              : step === 3
                ? "Send request"
                : "Next"}
        </Button>
      </div>
    </form>
  );
}
