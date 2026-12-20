import type { Metadata } from "next";
import { PhotographyAlbum } from "@/components/photography/PhotographyAlbum";
import { playground } from "@/lib/playground";

export const metadata: Metadata = {
  title: `${playground.en} · ${playground.zh}`,
  description: "Animated shorts, photographs and personal experiments by Kathy Wu.",
};

export default async function PlaygroundPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string | string[] }>;
}) {
  const { view } = await searchParams;
  return <PhotographyAlbum view={view === "photography" || view === "animation" ? view : "all"} />;
}
