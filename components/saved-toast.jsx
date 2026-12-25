"use client";

import { useEffect } from "react";
import { showSavedToast } from "@/lib/toast";

// Shows the message that a login saved. It is in the frame of every dashboard.
export function SavedToast() {
  useEffect(showSavedToast, []);
  return null;
}
