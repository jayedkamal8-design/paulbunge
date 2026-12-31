import type { Metadata } from "next";
import { HelpView } from "@/components/HelpView";

export const metadata: Metadata = {
  title: "Help & Instructions",
  description: "How to use the Paul-Bunge balance simulator and how its scientific model works.",
  alternates: { canonical: "/help" },
};

export default function HelpPage() {
  return <HelpView />;
}
