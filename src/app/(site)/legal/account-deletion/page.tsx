import { LegalDocument, legalMetadata } from "../_components/legal-document";

export const metadata = legalMetadata("account-deletion");

export default function Page() {
  return <LegalDocument slug="account-deletion" />;
}
