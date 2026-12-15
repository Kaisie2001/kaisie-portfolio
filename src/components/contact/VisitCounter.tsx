"use client";

import { useEffect } from "react";

export function VisitCounter() {
  useEffect(() => {
    if (navigator.doNotTrack === "1") return;
    void fetch("/api/visits", {method: "POST", keepalive: true}).catch(() => {});
  }, []);
  return null;
}
