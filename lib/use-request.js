import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

// Loads one collection request. After an action, setRequest shows the new version.
export function useRequest(path) {
  const [request, setRequest] = useState(null);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let ignore = false; // true when the page was closed before the answer came

    apiFetch(path)
      .then(({ data }) => {
        if (ignore) return;
        setRequest(data);
        setError(null);
      })
      .catch((error) => {
        if (!ignore) setError(error.message);
      });

    return () => {
      ignore = true;
    };
  }, [path, reloadCount]);

  // The old version stays on screen while the new one loads
  const reload = () => setReloadCount((count) => count + 1);

  return { request, setRequest, error, reload };
}
