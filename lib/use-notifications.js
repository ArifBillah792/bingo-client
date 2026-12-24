import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

const pageSize = 10;
const refreshEvery = 60 * 1000; // one minute

// Loads the newest notifications of the logged-in user, and again every minute
export function useNotifications() {
  const [limit, setLimit] = useState(pageSize);
  const [reloadCount, setReloadCount] = useState(0);
  const [items, setItems] = useState(null); // null until the first answer
  const [meta, setMeta] = useState({ total: 0, unread: 0 });
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false; // true when a newer request has replaced this one

    apiFetch(`/notifications?limit=${limit}`)
      .then((body) => {
        if (ignore) return;
        setItems(body.data);
        setMeta(body.meta);
        setError(null);
      })
      .catch((error) => {
        if (!ignore) setError(error.message);
      });

    return () => {
      ignore = true;
    };
  }, [limit, reloadCount]);

  const reload = () => setReloadCount((count) => count + 1);

  useEffect(() => {
    // A tab in the background does not need to ask the server
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") setReloadCount((count) => count + 1);
    }, refreshEvery);
    return () => clearInterval(timer);
  }, []);

  // path: "/notifications/<id>/read" or "/notifications/read-all"
  async function markRead(path) {
    try {
      await apiFetch(path, { method: "PATCH" });
      reload();
    } catch (error) {
      setError(error.message);
    }
  }

  return {
    items,
    unread: meta.unread,
    error,
    reload,
    markOneRead: (id) => markRead(`/notifications/${id}/read`),
    markAllRead: () => markRead("/notifications/read-all"),
    // The API gives at most 100 at once
    hasMore: items !== null && items.length < meta.total && limit < 100,
    showMore: () => setLimit((old) => old + pageSize),
  };
}
