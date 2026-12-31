import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = {
  title: "About the Project & Creator",
  description: "Learn about the Paul-Bunge Balance open-source educational project and its creator, Jayed Kamal Chowdhury.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
