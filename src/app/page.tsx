import type { Metadata, Viewport } from "next";
import { OpticalExperience } from "@/components/optical/OpticalExperience";

export const metadata: Metadata = {
  title: "Cassy Wu — Smart City, Spatial Intelligence & AI Solutions",
  description:
    "A curated archive of what Cassy Wu has researched, designed, and built — spanning AI product prototypes, interactive web tools, data analytics, and design work.",
  openGraph: {
    type: "website",
    url: "https://kxin.dev",
    title: "Cassy Wu — Portfolio",
    description:
      "A curated archive of what I've researched, designed, and built — spanning AI product prototypes, interactive web tools, data analytics, and design work.",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Cassy Wu Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cassy Wu — Portfolio",
    description:
      "A curated archive of what I've researched, designed, and built — spanning AI product prototypes, interactive web tools, data analytics, and design work.",
    images: ["/images/og-cover.png"],
  },
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function HomePage() {
  return <OpticalExperience />;
}
