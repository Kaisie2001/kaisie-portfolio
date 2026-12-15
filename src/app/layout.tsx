import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Providers } from "@/components/Providers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kxin.dev"),
  title: {
    default:
      "Cassy Wu (Kaixin Wu) — Smart City, Spatial Intelligence & AI Solutions",
    template: "%s — Cassy Wu",
  },
  description:
    "Cassy Wu (Kaixin Wu) — Turning urban planning, spatial data modeling, smart city systems, and AI prototyping into testable real-world solutions.",
  openGraph: {
    type: "website",
    url: "https://kxin.dev",
    siteName: "Cassy Wu Portfolio",
    title: "Cassy Wu (Kaixin Wu) — Smart City, Spatial Intelligence & AI Solutions",
    description:
      "Smart City · Spatial Intelligence · AI & Interactive Prototyping — turning complex urban challenges into testable tools.",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Cassy Wu Portfolio — Smart City, Spatial Intelligence & AI Prototyping",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cassy Wu (Kaixin Wu) — Smart City, Spatial Intelligence & AI Solutions",
    description:
      "Smart City · Spatial Intelligence · AI & Interactive Prototyping — turning complex urban challenges into testable tools.",
    images: ["/images/og-cover.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full min-h-dvh max-h-dvh overflow-hidden bg-[#f7f6f3] antialiased`}
    >
      <body className="flex min-h-dvh max-h-dvh flex-col overflow-hidden bg-[#f7f6f3] font-sans text-stone-800">
        <Providers>
          <SiteHeader />
          <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
