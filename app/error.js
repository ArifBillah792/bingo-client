"use client"; // Next.js needs this for error pages

import { ServerError } from "@/components/server-error";

// Shown when a page or a dashboard layout breaks, for example when Express does not answer
export default function Error({ error, retry }) {
  return <ServerError error={error} retry={retry} />;
}
