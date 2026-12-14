import { CONTACT_LINKS } from "@/lib/contactLinks";

type IconVariant = "dark" | "light";

export function SocialIcons({
  variant = "dark",
  showResume = false,
  resumeHref = "/resume.pdf",
}: {
  variant?: IconVariant;
  showResume?: boolean;
  resumeHref?: string;
}) {
  const linkClass =
    variant === "dark"
      ? "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#c8c4bc] transition hover:border-[#f23838] hover:text-[#f23838] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#f23838]"
      : "inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition hover:border-stone-900 hover:text-stone-900 focus-visible:outline focus-visible:outline-1 focus-visible:outline-stone-900";

  const items = [
    {
      label: "LinkedIn",
      href: CONTACT_LINKS.linkedin,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      href: CONTACT_LINKS.github,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
    {
      label: "Instagram (@kaisiewu)",
      href: CONTACT_LINKS.instagram,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      label: "Email",
      href: CONTACT_LINKS.email,
      external: false,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          aria-label={item.label}
          title={item.label}
          className={linkClass}
        >
          {item.icon}
        </a>
      ))}
      {showResume ? (
        <a
          href={resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          className={
            variant === "dark"
              ? "inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#f5f3ef] transition hover:border-[#f23838] hover:text-[#f23838]"
              : "inline-flex h-9 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-stone-800 transition hover:border-stone-900"
          }
        >
          CV PDF <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </div>
  );
}
