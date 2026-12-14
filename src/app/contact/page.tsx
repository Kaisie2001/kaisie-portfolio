import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Cassy Wu (Kaixin Wu) — Send a direct message or reach out via phone and email.",
};

export default function ContactPage() {
  return <ContactSection />;
}
