import type { Metadata } from "next";
import { TraceWallShowcase } from "@/components/work/TraceWallShowcase";

export const metadata: Metadata = {
  title: "TraceWall-HK — Circular Carbon Passport for Commercial Fit-Outs",
  description:
    "Hong Kong-localised digital material passport and dynamic LCA carbon comparison SaaS prototype for commercial interior partition systems.",
};

export default function TraceWallPage() {
  return <TraceWallShowcase />;
}
