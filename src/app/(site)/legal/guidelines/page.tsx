import { PolicyDocument, policyMetadata } from "@/components/policy-document";

export const metadata = policyMetadata("guidelines");

export default function Page() {
  return <PolicyDocument slug="guidelines" />;
}
