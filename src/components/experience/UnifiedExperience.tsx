"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { HeroSection } from "@/components/hero/HeroSection";
import { ResumeView } from "@/app/resume/ResumeView";
import { WorkGallerySection } from "@/components/gallery/WorkGallerySection";
import { workGalleryProjects } from "@/components/gallery/workGalleryProjects";
import { PhotographyStrip } from "@/components/photography/PhotographyStrip";
import { ContactSection } from "@/components/contact/ContactSection";
import type { Lang } from "@/lib/portfolioCopy";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./experience.module.css";

type SectionId = "hero" | "resume" | "gallery" | "contact";

function resolveHashTarget(hash: string): SectionId {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (clean === "resume") return "resume";
  if (clean === "gallery" || clean === "work" || clean === "projects") return "gallery";
  if (clean === "contact") return "contact";
  return "hero";
}

function getElementScrollTop(el: HTMLElement, host: HTMLElement) {
  return (
    host.scrollTop +
    (el.getBoundingClientRect().top - host.getBoundingClientRect().top)
  );
}

export function UnifiedExperience({
  introPending = false,
  deferHeroIntro = false,
}: {
  introPending?: boolean;
  deferHeroIntro?: boolean;
} = {}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pulseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { lang, setLang: onLanguageChange } = useLanguage();
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [stickyVisible, setStickyVisible] = useState(false);
  const [navPulsing, setNavPulsing] = useState(false);
  const [visibleBands, setVisibleBands] = useState<Record<SectionId, boolean>>({
    hero: true,
    resume: false,
    gallery: false,
    contact: false,
  });

  const projects = useMemo(() => workGalleryProjects(lang), [lang]);
  const zh = lang === "zh";

  useEffect(() => {
    const host = scrollerRef.current;
    if (!host || !introPending) return;
    host.inert = true;
    return () => {
      host.inert = false;
    };
  }, [introPending]);

  const markBandVisible = useCallback((id: SectionId) => {
    setVisibleBands((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const scrollToSection = useCallback(
    (target: SectionId, smooth = true) => {
      const host = scrollerRef.current;
      if (!host) return;

      markBandVisible(target);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior: ScrollBehavior = smooth && !reduced ? "smooth" : "auto";

      if (smooth && !reduced) {
        if (pulseTimer.current) clearTimeout(pulseTimer.current);
        setNavPulsing(true);
        pulseTimer.current = setTimeout(() => {
          setNavPulsing(false);
          pulseTimer.current = null;
        }, 240);
      }

      if (target === "hero") {
        host.scrollTo({ top: 0, behavior });
      } else {
        const el = host.querySelector<HTMLElement>(`#${target}`);
        if (el) {
          const stickyOffset = 58;
          const targetTop = getElementScrollTop(el, host);
          host.scrollTo({
            top: Math.max(0, targetTop - stickyOffset),
            behavior,
          });
        }
      }

      setActiveSection(target);
      history.replaceState(
        history.state,
        "",
        `${location.pathname}${location.search}#${target}`,
      );
    },
    [markBandVisible],
  );

  useEffect(() => {
    const host = scrollerRef.current;
    if (!host || introPending) return;

    if (location.hash) {
      const initialTarget = resolveHashTarget(location.hash);
      if (initialTarget !== "hero") {
        requestAnimationFrame(() => scrollToSection(initialTarget, false));
      }
    }

    const syncScrollSpy = () => {
      const top = host.scrollTop;
      const viewBottom = top + host.clientHeight;
      const resumeEl = host.querySelector<HTMLElement>("#resume");
      const galleryEl = host.querySelector<HTMLElement>("#gallery");
      const contactEl = host.querySelector<HTMLElement>("#contact");

      const resumeTop = resumeEl ? getElementScrollTop(resumeEl, host) : Infinity;
      const galleryTop = galleryEl ? getElementScrollTop(galleryEl, host) : Infinity;
      const contactTop = contactEl ? getElementScrollTop(contactEl, host) : Infinity;

      setStickyVisible(top > 360);

      // Reveal any band entering the lower 15% of the viewport smoothly
      setVisibleBands((prev) => {
        const next: Record<SectionId, boolean> = {
          hero: true,
          resume: prev.resume || viewBottom - 80 >= resumeTop,
          gallery: prev.gallery || viewBottom - 80 >= galleryTop,
          contact: prev.contact || viewBottom - 80 >= contactTop,
        };
        if (
          next.resume === prev.resume &&
          next.gallery === prev.gallery &&
          next.contact === prev.contact
        ) {
          return prev;
        }
        return next;
      });

      const atBottom = viewBottom >= host.scrollHeight - 40;
      const probe = top + 200;
      if (atBottom || probe >= contactTop) {
        setActiveSection("contact");
      } else if (probe >= galleryTop) {
        setActiveSection("gallery");
      } else if (probe >= resumeTop) {
        setActiveSection("resume");
      } else {
        setActiveSection("hero");
      }
    };

    const onHashChange = () => {
      const target = resolveHashTarget(location.hash);
      scrollToSection(target, true);
    };

    syncScrollSpy();
    host.addEventListener("scroll", syncScrollSpy, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    return () => {
      host.removeEventListener("scroll", syncScrollSpy);
      window.removeEventListener("hashchange", onHashChange);
      if (pulseTimer.current) clearTimeout(pulseTimer.current);
    };
  }, [introPending, scrollToSection]);

  const navItems: { id: SectionId; en: string; zh: string }[] = [
    { id: "hero", en: "About", zh: "关于我" },
    { id: "resume", en: "Resume", zh: "履历" },
    { id: "gallery", en: "Projects", zh: "项目" },
    { id: "contact", en: "Contact", zh: "联系" },
  ];

  const activeIndex =
    activeSection === "hero"
      ? 1
      : activeSection === "resume"
        ? 2
        : activeSection === "gallery"
          ? 3
          : 4;

  return (
    <div
      ref={scrollerRef}
      id="cassy-unified-experience"
      className={styles.experience}
      data-experience-section={activeSection}
    >
      {/* Cross-fading atmospheric gradients that shift tone between chapters */}
      <div className={styles.ambientBackdrop} aria-hidden="true" />
      <div
        className={`${styles.ambientLayer} ${styles.ambientHero}`}
        data-active={activeSection === "hero"}
        aria-hidden="true"
      />
      <div
        className={`${styles.ambientLayer} ${styles.ambientResume}`}
        data-active={activeSection === "resume"}
        aria-hidden="true"
      />
      <div
        className={`${styles.ambientLayer} ${styles.ambientGallery}`}
        data-active={activeSection === "gallery"}
        aria-hidden="true"
      />
      <div
        className={`${styles.ambientLayer} ${styles.ambientContact}`}
        data-active={activeSection === "contact"}
        aria-hidden="true"
      />

      {/* Persistent sticky navigation shown once scrolled below Hero */}
      <header
        className={styles.stickyNav}
        data-visible={stickyVisible}
        aria-hidden={!stickyVisible}
        inert={!stickyVisible}
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("hero")}
              className="cursor-pointer font-display text-lg font-medium tracking-tight text-[#f5f3ef] transition hover:text-[#f23838]"
            >
              Cassy Wu
            </button>
            <span className="font-mono text-[10px] tracking-[0.2em] text-stone-400">
              {`0${activeIndex} / 04`}
            </span>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em]"
            aria-label="Section navigation"
          >
            {navItems.map((item, idx) => (
              <span key={item.id} className="flex items-center gap-x-2">
                {idx > 0 ? (
                  <span className="text-stone-700" aria-hidden>
                    /
                  </span>
                ) : null}
                {item.id === "contact" ? (
                  <>
                    <Link
                      href="/photography"
                      className="cursor-pointer text-stone-400 transition hover:text-[#f5f3ef]"
                    >
                      {zh ? "摄影" : "Photos"}
                    </Link>
                    <span className="text-stone-700" aria-hidden>
                      /
                    </span>
                  </>
                ) : null}
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={
                    activeSection === item.id
                      ? "cursor-pointer text-[#f5f3ef] underline decoration-[#f23838] underline-offset-4"
                      : "cursor-pointer text-stone-400 transition hover:text-[#f5f3ef]"
                  }
                >
                  {zh ? item.zh : item.en}
                </button>
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
            <button
              type="button"
              onClick={() => onLanguageChange("en")}
              className={
                !zh
                  ? "cursor-pointer text-[#f5f3ef]"
                  : "cursor-pointer text-stone-500 transition hover:text-stone-200"
              }
            >
              EN
            </button>
            <span className="text-stone-700" aria-hidden>
              |
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange("zh")}
              className={
                zh
                  ? "cursor-pointer text-[#f5f3ef]"
                  : "cursor-pointer text-stone-500 transition hover:text-stone-200"
              }
            >
              中文
            </button>
          </div>
        </div>
      </header>

      <div className={styles.contentTrack} data-nav-pulsing={navPulsing}>
        {/* 1. About / Hero */}
        <div className={styles.sectionBand} data-band-visible={visibleBands.hero}>
          <HeroSection
            embedded
            active={!deferHeroIntro}
            deferIntro={deferHeroIntro}
            externalLang={lang}
            onLanguageChange={onLanguageChange}
            onExploreResume={() => scrollToSection("resume")}
            onExploreWorks={() => scrollToSection("gallery")}
            onExploreContact={() => scrollToSection("contact")}
          />
        </div>

        {/* Gradient transition bridge -> 02 Resume */}
        <div className={styles.chapterBridge} aria-hidden="true">
          <span className={styles.bridgeRule} />
          <span className={styles.bridgeLabel}>
            <span className={styles.bridgeIndex}>02</span> · {zh ? "个人履历" : "RESUME & ABOUT ME"}
          </span>
          <span className={styles.bridgeRule} />
        </div>

        {/* 2. Resume & About Me */}
        <div className={styles.sectionBand} data-band-visible={visibleBands.resume}>
          <ResumeView embedded />
        </div>

        {/* Gradient transition bridge -> 03 Selected Works */}
        <div className={styles.chapterBridge} aria-hidden="true">
          <span className={styles.bridgeRule} />
          <span className={styles.bridgeLabel}>
            <span className={styles.bridgeIndex}>03</span> · {zh ? "精选作品" : "SELECTED WORKS"}
          </span>
          <span className={styles.bridgeRule} />
        </div>

        {/* 3. Projects / Selected Works + Compact Photography Strip */}
        <div className={styles.sectionBand} data-band-visible={visibleBands.gallery}>
          <WorkGallerySection
            embedded
            lang={lang}
            active
            dark
            projects={projects}
            heading={zh ? "精选作品" : "Selected Works"}
          />
          <PhotographyStrip lang={lang} />
        </div>

        {/* Gradient transition bridge -> 04 Contact */}
        <div className={styles.chapterBridge} aria-hidden="true">
          <span className={styles.bridgeRule} />
          <span className={styles.bridgeLabel}>
            <span className={styles.bridgeIndex}>04</span> · {zh ? "直接联系" : "CONTACT"}
          </span>
          <span className={styles.bridgeRule} />
        </div>

        {/* 4. Direct Contact Form */}
        <div className={styles.sectionBand} data-band-visible={visibleBands.contact}>
          <ContactSection embedded />
        </div>

        <footer className={styles.footer}>© {new Date().getFullYear()} Cassy Wu</footer>
      </div>
    </div>
  );
}
