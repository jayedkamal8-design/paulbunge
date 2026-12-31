import type { Metadata } from "next";
import { LabWorkspace } from "@/components/LabWorkspace";

export const metadata: Metadata = {
  title: "Paul-Bunge Balance Simulator for HSC Chemistry | Interactive Virtual Lab",
  description: "Explore the Paul-Bunge chemical balance with a clickable 2D instrument, draggable rider, virtual weighing experiment, rider-constant calculator, formulas and HSC chemistry practice. Free English and Bangla learning tool for students in Bangladesh.",
  keywords: ["Paul-Bunge balance simulator", "Paul Bunge balance", "পল-বুঙ্গি ব্যালেন্স", "HSC chemistry Bangladesh", "HSC chemistry practical", "chemical balance experiment", "rider constant calculation", "virtual chemistry lab"],
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <LabWorkspace />;
}
