import type { Metadata } from "next";
import { sesame } from "@/lib/playground";
import { LittleSesame } from "./LittleSesame";

const title = `${sesame.en} · ${sesame.zh}`;
const description = "A holiday short by Kathy Wu. How the eggshells from my breakfast became Christmas snow and a runaway ball of sesame filling.";
const images = [{ url: "/sesame/poster.webp", width: 1440, height: 1800, alt: title }];

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images, url: "/work/little-sesame", type: "article" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function LittleSesamePage() {
  return <LittleSesame />;
}
