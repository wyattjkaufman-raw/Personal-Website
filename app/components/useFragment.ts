"use client";
import { useSyncExternalStore } from "react";

function onChange(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

// Native links keep each collection and project shareable with Back/Forward support.
export function useFragment() {
  return useSyncExternalStore(onChange, () => location.hash.slice(1), () => "");
}
