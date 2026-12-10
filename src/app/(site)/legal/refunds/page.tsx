import { PolicyDocument, policyMetadata } from "@/components/policy-document";

export const metadata = policyMetadata("refunds");

export default function Page() {
  return <PolicyDocument slug="refunds" />;
}
