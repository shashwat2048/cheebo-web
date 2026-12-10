"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function RefreshDiscovery() {
  const router = useRouter();

  useEffect(() => {
    function refreshVisiblePage() {
      if (document.visibilityState === "visible") router.refresh();
    }

    const timer = window.setInterval(refreshVisiblePage, 30_000);
    document.addEventListener("visibilitychange", refreshVisiblePage);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshVisiblePage);
    };
  }, [router]);

  return null;
}
