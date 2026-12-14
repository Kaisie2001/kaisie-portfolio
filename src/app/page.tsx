import type { Metadata, Viewport } from "next";
import { OpticalExperience } from "@/components/optical/OpticalExperience";

export const metadata: Metadata = {
  title: "Cassy Wu — AI Solutions, Spatial Intelligence & Smart Mobility",
  description:
    "Cassy Wu (Kaixin Wu) — Trained to design physical cities, wired to build digital solutions across spatial intelligence, smart city, autonomous mobility, and AI prototyping.",
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function HomePage() {
  return <OpticalExperience />;
}
