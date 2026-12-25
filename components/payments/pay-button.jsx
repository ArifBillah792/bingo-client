"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { showError } from "@/lib/toast";

// Asks Express for a payment page and opens it. Only the request id is sent:
// the server knows the amount.
export function PayButton({ requestId, label = "Pay now", className }) {
  const [pending, setPending] = useState(false);

  // The browser's Back button can bring this page back exactly as it was left.
  // Then the button must work again.
  useEffect(() => {
    const handleShow = (event) => event.persisted && setPending(false);
    window.addEventListener("pageshow", handleShow);
    return () => window.removeEventListener("pageshow", handleShow);
  }, []);

  async function handlePay() {
    setPending(true);
    try {
      const { data } = await apiFetch("/payments", {
        method: "POST",
        body: JSON.stringify({ requestId }),
      });
      // The gateway is another website, so this is a full page load
      window.location.assign(data.url);
    } catch (error) {
      showError(error);
      setPending(false);
    }
  }

  return (
    <Button size="lg" onClick={handlePay} disabled={pending} className={className}>
      {pending ? "Opening payment page..." : label}
    </Button>
  );
}
