import type { Metadata, Viewport } from "next";
import { OpticalExperience } from "@/components/optical/OpticalExperience";

export const metadata: Metadata = {
  title: "Cassy Wu — Smart City, Spatial Intelligence & AI Solutions",
  description:
    "Cassy Wu (Kaixin Wu) — Trained to design physical cities, wired to build digital solutions across smart city systems, spatial intelligence, and AI prototyping.",
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function HomePage() {
  return <OpticalExperience />;
}
