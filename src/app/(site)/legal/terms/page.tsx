import { PolicyDocument, policyMetadata } from "@/components/policy-document";

export const metadata = policyMetadata("terms");

export default function Page() {
  return <PolicyDocument slug="terms" />;
}
