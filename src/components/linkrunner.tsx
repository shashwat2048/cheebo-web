"use client";

import Script from "next/script";
import { useEffect } from "react";
import { flushLinkrunnerLogin } from "@/lib/linkrunner";

/** Loads Linkrunner web attribution and reports a login that finished on the previous page. */
export function Linkrunner({ token }: { token?: string }) {
  useEffect(() => {
    if (token) flushLinkrunnerLogin();
  }, [token]);

  if (!token) return null;
  return <Script src="https://cdn.linkrunner.io/web/v1/lr.js" data-token={token} strategy="afterInteractive" />;
}
