import type { Metadata } from "next";
import { HelpCentre } from "@/components/help-centre";

export const metadata: Metadata = {
  title: "Help centre",
  description: "Find answers about your Cheebo account, calls, payments, privacy and creator onboarding.",
};

export default function HelpPage() {
  return <HelpCentre />;
}
