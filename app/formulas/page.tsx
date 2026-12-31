import type { Metadata } from "next";
import { FormulaLibrary } from "@/components/FormulaLibrary";

export const metadata: Metadata = {
  title: "Formula Library",
  description: "Every formula used with the Paul-Bunge balance, with symbols, units and worked examples.",
  alternates: { canonical: "/formulas" },
};

export default function FormulasPage() {
  return <FormulaLibrary />;
}
