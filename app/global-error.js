"use client"; // Next.js needs this for error pages

import { ServerError } from "@/components/server-error";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

// Shown only when app/layout.js itself breaks. It replaces that layout, so it needs
// its own html, body, fonts and styles.
export default function GlobalError({ error, retry }) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ServerError error={error} retry={retry} />
      </body>
    </html>
  );
}
