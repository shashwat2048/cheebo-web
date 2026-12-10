import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    const headers = [{ key: "Referrer-Policy", value: "no-referrer" }];
    return ["/creators/verify", "/creator-verification", "/pay/result", "/payu/callback"]
      .map((source) => ({ source, headers }));
  },
  async rewrites() {
    return [{ source: "/payu/callback", destination: "/pay/result" }];
  },
  async redirects() {
    return [
      { source: "/guidelines", destination: "/legal/guidelines", permanent: true },
      { source: "/privacy", destination: "/legal/privacy", permanent: true },
      { source: "/terms", destination: "/legal/terms", permanent: true },
      { source: "/refund", destination: "/legal/refunds", permanent: true },
      { source: "/creator-registration", destination: "/creators/apply", permanent: true },
      { source: "/creator-verification", destination: "/creators/verify", permanent: false },
      { source: "/payment-summary", destination: "/pay", permanent: true },
      { source: "/payment-gateway", destination: "/pay/checkout", permanent: true },
      { source: "/app", destination: "/download", permanent: false },
    ];
  },
  turbopack: {
    root: path.join(import.meta.dirname),
    rules: {
      "globals.css": {
        condition: { not: "foreign" },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
