import type { Metadata } from "next";
import { PracticeQuiz } from "@/components/PracticeQuiz";

export const metadata: Metadata = {
  title: "Practice & Quiz",
  description: "HSC-level practice questions on the Paul-Bunge balance, including generated numerical problems.",
  alternates: { canonical: "/practice" },
};

export default function PracticePage() {
  return <PracticeQuiz />;
}
