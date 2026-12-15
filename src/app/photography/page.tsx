import type { Metadata } from "next";
import { PhotographyAlbum } from "@/components/photography/PhotographyAlbum";

export const metadata: Metadata = {
  title: "Photography — Cassy Wu",
  description: "Online photography album by Cassy Wu.",
};

export default function PhotographyPage() {
  return <PhotographyAlbum />;
}
