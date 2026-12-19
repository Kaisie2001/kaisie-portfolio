import type { Metadata, Viewport } from "next";
import { OpticalExperience } from "@/components/optical/OpticalExperience";

export const metadata: Metadata = {
  title: "Kathy Wu — Smart City, Spatial Intelligence & AI Solutions",
  description:
    "Kathy Wu's portfolio of past work from study and internships, including AI prototypes, interactive web tools, data research, and design projects.",
  openGraph: {
    type: "website",
    url: "https://kxin.dev",
    title: "Kathy Wu — Portfolio",
    description:
      "My portfolio of past work from study and internships, including AI prototypes, interactive web tools, data research, and design projects.",
    images: [
      {
        url: "/images/kathy-wu-portfolio.png",
        width: 1200,
        height: 630,
        alt: "Kathy Wu Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kathy Wu — Portfolio",
    description:
      "My portfolio of past work from study and internships, including AI prototypes, interactive web tools, data research, and design projects.",
    images: ["/images/kathy-wu-portfolio.png"],
  },
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function HomePage() {
  return <OpticalExperience />;
}
