import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_LINKS } from "@/lib/contactLinks";
import { SocialIcons } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Cassy Wu (Kaixin Wu) — AI Solutions, Spatial Intelligence, Smart City & Smart Mobility in Hong Kong.",
};

export default function ContactPage() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f23838]">
          Contact
        </p>
        <h1 className="mt-3 font-display text-4xl font-normal tracking-tight text-[#f5f3ef] sm:text-5xl">
          Get in touch
        </h1>
        <p className="copy-cn mt-2 text-stone-400">联系我 · 香港可即时入职 (IANG)</p>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[#c8c4bc] sm:text-base">
          Open to opportunities in Hong Kong across{" "}
          <strong className="font-medium text-[#f5f3ef]">AI Solutions</strong>,{" "}
          <strong className="font-medium text-[#f5f3ef]">Spatial Intelligence &amp; Urban Analytics</strong>,{" "}
          <strong className="font-medium text-[#f5f3ef]">Smart City &amp; ESG</strong>, and{" "}
          <strong className="font-medium text-[#f5f3ef]">Smart Mobility Product</strong>.
        </p>

        <div className="mt-8">
          <SocialIcons variant="dark" showResume resumeHref="/resume.pdf" />
        </div>

        <ul className="mt-12 space-y-8 border-t border-white/10 pt-10">
          <li>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
              Email
            </p>
            <a
              href={CONTACT_LINKS.email}
              className="mt-2 inline-block font-display text-xl text-[#f5f3ef] underline decoration-white/25 underline-offset-[6px] transition hover:text-[#f23838] hover:decoration-[#f23838]"
            >
              {CONTACT_LINKS.emailDisplay}
            </a>
          </li>
          <li>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
              Phone · WeChat
            </p>
            <p className="mt-2 font-display text-xl text-[#f5f3ef]">
              {CONTACT_LINKS.phone} · WeChat: {CONTACT_LINKS.wechatId}
            </p>
          </li>
          <li>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
              Social
            </p>
            <div className="mt-2 flex flex-wrap gap-5 font-display text-lg text-[#f5f3ef]">
              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/25 underline-offset-[6px] transition hover:text-[#f23838] hover:decoration-[#f23838]"
              >
                LinkedIn ↗
              </a>
              <a
                href={CONTACT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/25 underline-offset-[6px] transition hover:text-[#f23838] hover:decoration-[#f23838]"
              >
                GitHub (@Kaisie2001) ↗
              </a>
              <a
                href={CONTACT_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/25 underline-offset-[6px] transition hover:text-[#f23838] hover:decoration-[#f23838]"
              >
                Instagram (@kaisiewu) ↗
              </a>
            </div>
          </li>
        </ul>

        <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
          <Link
            href="/resume"
            className="text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef] hover:decoration-[#f23838]"
          >
            Resume &amp; About Me
          </Link>
          <span className="mx-3 text-stone-700" aria-hidden>
            |
          </span>
          <Link
            href="/#gallery"
            className="text-stone-400 underline decoration-white/25 underline-offset-4 transition hover:text-[#f5f3ef] hover:decoration-[#f23838]"
          >
            Selected Works
          </Link>
        </p>
      </div>
    </div>
  );
}
