import type { Metadata } from "next";
import { LearnView } from "@/components/LearnView";

export const metadata: Metadata = {
  title: "Learn the Instrument",
  description:
    "Construction, operating principle, rider constant, procedure, precautions and common mistakes of the Paul-Bunge balance (English and Bangla).",
};

export default function LearnPage() {
  return <LearnView />;
}
