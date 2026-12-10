import { LegalDocument, legalMetadata } from "../_components/legal-document";

export const metadata = legalMetadata("guidelines");

export default function Page() {
  return <LegalDocument slug="guidelines" />;
}
