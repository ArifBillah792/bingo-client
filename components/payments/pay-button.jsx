"use client";

import { useEffect, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

// Asks Express for a payment page and opens it. Only the request id is sent:
// the server knows the amount.
export function PayButton({ requestId, label = "Pay now", className }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState(null);

  // The browser's Back button can bring this page back exactly as it was left.
  // Then the button must work again.
  useEffect(() => {
    const handleShow = (event) => event.persisted && setPending(false);
    window.addEventListener("pageshow", handleShow);
    return () => window.removeEventListener("pageshow", handleShow);
  }, []);

  async function handlePay() {
    setMessage(null);
    setPending(true);
    try {
      const { data } = await apiFetch("/payments", {
        method: "POST",
        body: JSON.stringify({ requestId }),
      });
      // The gateway is another website, so this is a full page load
      window.location.assign(data.url);
    } catch (error) {
      setMessage({ type: "error", text: error.message });
      setPending(false);
    }
  }

  return (
    <div className="space-y-3">
      <Button size="lg" onClick={handlePay} disabled={pending} className={className}>
        {pending ? "Opening payment page..." : label}
      </Button>
      <FormMessage message={message} />
    </div>
  );
}
