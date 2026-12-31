import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = {
  title: "About the Project & Creator",
  description: "Learn about the Paul-Bunge Balance educational project and its creator, Jayed Kamal.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
