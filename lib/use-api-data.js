import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

// Loads one answer that is only shown and never changed, like the dashboard numbers.
// Example: const { data, error, loading, reload } = useApiData("/admin/dashboard");
export function useApiData(path) {
  const [result, setResult] = useState(null); // null while loading
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let ignore = false; // true when the page was closed before the answer came

    apiFetch(path)
      .then(({ data }) => {
        if (!ignore) setResult({ data });
      })
      .catch((error) => {
        if (!ignore) setResult({ error: error.message });
      });

    return () => {
      ignore = true;
    };
  }, [path, reloadCount]);

  function reload() {
    setResult(null);
    setReloadCount((count) => count + 1);
  }

  return { data: result?.data, error: result?.error, loading: result === null, reload };
}
