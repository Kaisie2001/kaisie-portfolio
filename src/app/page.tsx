import type { Metadata, Viewport } from "next";
import { OpticalExperience } from "@/components/optical/OpticalExperience";

export const metadata: Metadata = {
  title: "Cassy Wu — Smart City, Spatial Intelligence & AI Solutions",
  description:
    "Cassy Wu (Kaixin Wu) — Trained to design physical cities, wired to build digital solutions across smart city systems, spatial intelligence, and AI prototyping.",
  openGraph: {
    type: "website",
    url: "https://kxin.dev",
    title: "Cassy Wu — Smart City, Spatial Intelligence & AI Solutions",
    description:
      "Smart City · Spatial Intelligence · AI & Interactive Prototyping — turning complex urban challenges into testable tools.",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Cassy Wu Portfolio — Smart City, Spatial Intelligence & AI Prototyping",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cassy Wu — Smart City, Spatial Intelligence & AI Solutions",
    description:
      "Smart City · Spatial Intelligence · AI & Interactive Prototyping — turning complex urban challenges into testable tools.",
    images: ["/images/og-cover.png"],
  },
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function HomePage() {
  return <OpticalExperience />;
}
