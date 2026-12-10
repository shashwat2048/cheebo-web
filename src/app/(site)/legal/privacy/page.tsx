import { PolicyDocument, policyMetadata } from "@/components/policy-document";

export const metadata = policyMetadata("privacy");

export default function Page() {
  return <PolicyDocument slug="privacy" />;
}
