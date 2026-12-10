import { LegalDocument, legalMetadata } from "../_components/legal-document";

export const metadata = legalMetadata("refunds");

export default function Page() {
  return <LegalDocument slug="refunds" />;
}
