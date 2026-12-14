import type { Metadata } from "next";
import { VeloboticsShowcase } from "@/components/work/VeloboticsShowcase";

export const metadata: Metadata = {
  title: "BUDI Cockpit HMI, Voice Director & AI Companion Design — Beijing Velobotics",
  description:
    "Interactive cockpit HMI simulator, MiniMax TTS Voice Director workbench with LED expression sync, and BUDI 3D/2.5D companion character design.",
};

export default function VeloboticsAiGuidePage() {
  return <VeloboticsShowcase />;
}
