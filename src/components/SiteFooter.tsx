"use client";

import { usePathname } from "next/navigation";

export function SiteFooter() {
  const pathname = usePathname();
  const isDark =
    pathname.startsWith("/work") ||
    pathname.startsWith("/projects") ||
    pathname.startsWith("/photography") ||
    pathname === "/resume" ||
    pathname === "/contact";

  return (
    <footer
      className={
        isDark
          ? "shrink-0 border-t border-white/10 bg-[#050505]"
          : "shrink-0 border-t border-stone-200/90"
      }
    >
      <div className="mx-auto max-w-4xl px-6 py-3 text-center sm:py-4">
        <p
          className={
            isDark
              ? "font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500"
              : "font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400"
          }
        >
          © {new Date().getFullYear()} Kathy Wu
        </p>
      </div>
    </footer>
  );
}
