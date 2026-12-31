import type { Metadata } from "next";
import { WeighingWorkspace } from "@/components/WeighingWorkspace";

export const metadata: Metadata = {
  title: "Virtual Weighing Experiment",
  description:
    "Guided virtual weighing experiment on a Paul-Bunge balance: level, zero, place the sample, add weights, set the rider and reach equilibrium.",
  alternates: { canonical: "/weighing" },
};

export default function WeighingPage() {
  return <WeighingWorkspace />;
}
