import type { Metadata } from "next";
import { ResumeView } from "./ResumeView";

export const metadata: Metadata = {
  title: "Resume & About Me",
  description:
    "Cassy Wu (Kaixin Wu) — HKU MSc Digital Urban Management (Distinction), SCUT BEng Urban & Rural Planning, AI Solutions, Spatial Intelligence & Smart Mobility.",
};

export default function ResumePage() {
  return <ResumeView />;
}
