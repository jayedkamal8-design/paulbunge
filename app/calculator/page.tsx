import type { Metadata } from "next";
import { CalculationLab } from "@/components/CalculationLab";

export const metadata: Metadata = {
  title: "Calculation Lab",
  description:
    "Paul-Bunge balance calculator: rider constant, rider contribution, known mass and unknown mass with every step shown (R = 2w/N).",
  alternates: { canonical: "/calculator" },
};

export default function CalculatorPage() {
  return <CalculationLab />;
}
