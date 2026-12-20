"use client";

import { SoundToggle } from "@/components/SelectionSound";
import { animations, playground } from "@/lib/playground";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { dispatchSplashReplay } from "@/components/SplashIntro";
import { useLanguage } from "@/contexts/LanguageContext";

type NavId = "home" | "work" | "resume" | "playground" | "contact";

const mainNav = [
  { id: "home" as const, href: "/", label: "About", zh: "关于我" },
  { id: "resume" as const, href: "/resume", label: "Resume", zh: "履历" },
  { id: "work" as const, href: "/#gallery", label: "Projects", zh: "项目" },
  { id: "playground" as const, href: playground.href, label: playground.en, zh: playground.zh },
  { id: "contact" as const, href: "/contact", label: "Contact", zh: "联系" },
];

function navLinkClass(active: boolean, dark: boolean) {
  if (dark) {
    return active
      ? "text-[#f5f3ef] underline decoration-[#f23838] underline-offset-4"
      : "text-stone-400 transition hover:text-[#f5f3ef]";
  }
  return active
    ? "text-stone-900 underline decoration-stone-400 underline-offset-4"
    : "text-stone-500 transition hover:text-stone-900";
}

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [hashSlide, setHashSlide] = useState<NavId>("home");

  const isDark =
    pathname.startsWith("/work") ||
    pathname.startsWith("/projects") ||
    pathname === playground.href ||
    pathname === "/resume" ||
    pathname === "/contact";

  useEffect(() => {
    if (pathname !== "/") return;
    const sync = () => {
      const h = window.location.hash;
      setHashSlide(h === "#work" || h === "#gallery" ? "work" : "home");
    };
    window.addEventListener("hashchange", sync);
    sync();
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  const navActive: NavId =
    pathname === "/resume"
      ? "resume"
      : pathname === playground.href || animations.some(film => film.href === pathname)
        ? "playground"
        : pathname === "/contact"
          ? "contact"
          : pathname.startsWith("/work") || pathname.startsWith("/projects") || pathname.startsWith("/lab")
            ? "work"
            : pathname === "/"
              ? hashSlide
              : "home";
  const slideIdx =
    navActive === "resume" ? 1 : navActive === "work" ? 2 : navActive === "contact" ? 3 : 0;
  const progressPct = ((slideIdx + 1) / 4) * 100;

  const onKathyClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    e.preventDefault();
    const h = window.location.hash;
    const atHome = h === "#home" || h === "" || h === "#";
    if (atHome) {
      dispatchSplashReplay();
    } else {
      window.location.hash = "home";
    }
  };

  const onDeckNavClick = (id: NavId) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/" || id === "playground") return;
    e.preventDefault();
    window.location.hash = id;
  };

  return (
    <header
      className={
        isDark
          ? "sticky top-0 z-50 shrink-0 border-b border-white/10 bg-[#050505]/95 backdrop-blur-md"
          : "sticky top-0 z-50 shrink-0 border-b border-stone-200/90 bg-[#f7f6f3]/95 backdrop-blur-md"
      }
    >
      <div
        className={
          isDark
            ? "pointer-events-none absolute bottom-0 left-0 h-px w-full bg-white/10"
            : "pointer-events-none absolute bottom-0 left-0 h-px w-full bg-stone-200/80"
        }
        aria-hidden
      >
        <div
          className={
            isDark
              ? "h-full bg-[#f23838]/80 transition-[width] duration-500 ease-out"
              : "h-full bg-stone-900/70 transition-[width] duration-500 ease-out"
          }
          style={{ width: pathname === "/" ? `${progressPct}%` : "0%" }}
        />
      </div>
      <div className="relative mx-auto flex max-w-4xl flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <Link
            href="/"
            onClick={onKathyClick}
            className={
              isDark
                ? "font-display text-xl font-medium tracking-tight text-[#f5f3ef] transition hover:text-[#f23838]"
                : "font-display text-xl font-medium tracking-tight text-stone-900 transition hover:text-stone-700"
            }
          >
            Kathy Wu
          </Link>
          <nav data-selection-sound
            className={
              isDark
                ? "flex flex-wrap items-center justify-between gap-x-1 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em] md:gap-x-2 md:text-[11px] md:tracking-[0.18em] text-stone-400"
                : "flex flex-wrap items-center justify-between gap-x-1 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em] md:gap-x-2 md:text-[11px] md:tracking-[0.18em] text-stone-500"
            }
            aria-label="Primary"
          >
            {mainNav.map((item, i) => (
              <span key={item.id} className="flex items-center gap-x-2">
                {i > 0 ? (
                  <span
                    className={isDark ? "hidden text-stone-700 md:inline" : "hidden text-stone-300 md:inline"}
                    aria-hidden
                  >
                    /
                  </span>
                ) : null}
                <Link
                  href={item.href}
                  onClick={onDeckNavClick(item.id)}
                  aria-current={navActive === item.id ? "page" : undefined}
                  className={navLinkClass(navActive === item.id, isDark)}
                >
                  {lang === "zh" ? item.zh : item.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>

        <div className="absolute top-5 right-5 flex flex-wrap items-center gap-x-4 gap-y-2 md:static">
          {pathname === "/" ? (
            <p
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-400"
              aria-live="polite"
            >
              {String(slideIdx + 1).padStart(2, "0")} / 04
            </p>
          ) : null}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em]">
            <SoundToggle />
            <button
              type="button"
              onClick={() => setLang("en")}
              className={
                isDark
                  ? lang === "en"
                    ? "text-[#f5f3ef]"
                    : "text-stone-500 transition hover:text-stone-200"
                  : lang === "en"
                    ? "text-stone-900"
                    : "text-stone-500 transition hover:text-stone-800"
              }
            >
              EN
            </button>
            <span className={isDark ? "text-stone-700" : "text-stone-300"} aria-hidden>
              |
            </span>
            <button
              type="button"
              onClick={() => setLang("zh")}
              className={
                isDark
                  ? lang === "zh"
                    ? "text-[#f5f3ef]"
                    : "text-stone-500 transition hover:text-stone-200"
                  : lang === "zh"
                    ? "text-stone-900"
                    : "text-stone-500 transition hover:text-stone-800"
              }
            >
              中文
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
