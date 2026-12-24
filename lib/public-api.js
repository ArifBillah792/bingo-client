import { cache } from "react";
import { connection } from "next/server";
import { apiUrl } from "@/lib/api-url";

// Loads a public list from Express. Runs on the server only.
// Returns null when the API fails, so the page can show an error in that one place.
async function getList(path) {
  // Wait for a real visitor. Without this, Next.js would also call the API during the build.
  await connection();
  try {
    const response = await fetch(`${apiUrl}/api/v1${path}`, {
      cache: "no-store", // changes made by the admin show at once
      signal: AbortSignal.timeout(10000), // do not wait longer than 10 seconds
    });
    if (!response.ok) return null;
    const { data } = await response.json();
    return data;
  } catch {
    return null;
  }
}

// cache() means the page and the footer share one request
export const getCategories = cache(() => getList("/categories"));
export const getAreas = cache(() => getList("/areas"));
