import type { Metadata } from "next";
import { DemoFlow } from "@/components/demo-flow";

export const metadata: Metadata = {
  title: "Product demo",
  description: "A three-step look at Cheebo: find your people, make it personal, join the moment.",
};

export default function DemoPage() {
  return <DemoFlow />;
}
