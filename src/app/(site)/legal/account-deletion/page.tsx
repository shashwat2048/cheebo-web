import { AccountDeletionForm } from "@/components/account-deletion-form";
import { LegalDocument, legalMetadata } from "../_components/legal-document";

export const metadata = legalMetadata("account-deletion", "Delete your account");

export default function Page() {
  return (
    <LegalDocument slug="account-deletion" heading="How to request deletion">
      <AccountDeletionForm />
    </LegalDocument>
  );
}
