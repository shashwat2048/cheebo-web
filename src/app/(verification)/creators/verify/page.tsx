import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { LoadingScreen } from "@/components/creator-verification/screens";
import { VerificationFlow } from "@/components/creator-verification/verification-flow";
import "@/styles/creator-verification-liveness.css";

export const metadata: Metadata = {
  title: "Creator verification",
  description: "Confirm your identity for your Cheebo creator account.",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function CreatorVerifyPage() {
  return (
    <div className="creator-verification-flow">
      <Suspense fallback={<LoadingScreen />}>
        <VerificationFlow />
      </Suspense>
    </div>
  );
}
