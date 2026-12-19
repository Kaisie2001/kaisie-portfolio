import type { Metadata } from "next";
import { PhotographyAlbum } from "@/components/photography/PhotographyAlbum";

export const metadata: Metadata = {
  title: "Photography",
  description: "Online photography album by Kathy Wu.",
};

export default function PhotographyPage() {
  return <PhotographyAlbum />;
}
