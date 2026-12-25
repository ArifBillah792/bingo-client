import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

// Loads one page of a list and loads it again when a filter changes.
// Example: const list = useList("/admin/areas");
// firstFilters are chosen from the start, like { status: "REQUESTED" }.
// The path may already have a fixed filter, like "/admin/requests?operatorId=...".
export function useList(path, firstFilters) {
  const [query, setQuery] = useState({
    search: "",
    status: "all",
    sort: "newest",
    page: 1,
    ...firstFilters,
  });
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState(null);

  const url = `${path}${path.includes("?") ? "&" : "?"}${new URLSearchParams(query)}`;
  // Changes with every new filter and every reload
  const requestKey = `${url}#${reloadCount}`;

  useEffect(() => {
    let ignore = false; // true when a newer request has replaced this one

    apiFetch(url)
      .then((body) => {
        if (!ignore) setResult({ requestKey, items: body.data, meta: body.meta });
      })
      .catch((error) => {
        if (!ignore) setResult({ requestKey, error: error.message });
      });

    return () => {
      ignore = true;
    };
  }, [url, requestKey]);

  return {
    query,
    // The result on screen belongs to an older request, so we are still loading
    loading: result?.requestKey !== requestKey,
    items: result?.items ?? [],
    meta: result?.meta,
    error: result?.error,
    // A new search or filter starts again from page 1
    setFilter: (changes) => setQuery((old) => ({ ...old, page: 1, ...changes })),
    reload: () => setReloadCount((count) => count + 1),
  };
}
