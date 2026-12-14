import type { Metadata } from "next";
import { ResumeView } from "./ResumeView";

export const metadata: Metadata = {
  title: "Resume & About Me",
  description:
    "Cassy Wu (Kaixin Wu) — Experience across urban planning (GZPI), spatial analytics (HKU/SCUT), autonomous mobility (Changan & Velobotics), and AI product prototyping.",
};

export default function ResumePage() {
  return <ResumeView />;
}
