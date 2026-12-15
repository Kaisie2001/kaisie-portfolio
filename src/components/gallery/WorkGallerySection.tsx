"use client";

import { useState } from "react";
import Link from "next/link";
import type { GalleryFixture } from "./galleryFixtures";
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type Lang,
  type PortfolioProject,
  type ProjectCategory,
} from "@/lib/projectsCatalog";
import { SocialIcons } from "@/components/SocialIcons";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import styles from "./HangingGallery.module.css";

const LIGHT_MAT_IDS = new Set([
  "heat-equity",
  "fresh-retail-ml",
  "hk-gba-spatial-analytics",
  "baiyun-water-urban-renewal",
  "urban-renewal-design",
  "tianhe-intergenerational-community",
]);

function GalleryProjectRow({
  project,
  index,
  lang,
}: {
  project: PortfolioProject;
  index: number;
  lang: Lang;
}) {
  const zh = lang === "zh";
  const reversed = index % 2 === 1;
  const lightMat = LIGHT_MAT_IDS.has(project.id);
  const coverFitClass =
    project.coverFit === "contain" ? styles.coverContain : styles.coverCover;

  return (
    <ScrollReveal delayMs={reversed ? 70 : 0}>
      <article className={`${styles.row} ${reversed ? styles.rowReversed : ""}`}>
        <div className={styles.frameCol}>
          <Link
            href={project.href}
            className={styles.hangingAssembly}
            aria-label={`${project.number} ${project.title[lang]}`}
          >
            <div className={styles.hangerRig} aria-hidden="true">
              <span className={styles.wallPin} />
              <svg viewBox="0 0 112 23" className={styles.wireSvg} fill="none">
                <path
                  d="M56 1 L8 22 M56 1 L104 22"
                  stroke="rgba(245, 243, 239, 0.34)"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            <div className={styles.frameOuter}>
              <div
                className={`${styles.frameMat} ${lightMat ? styles.frameMatLight : ""}`}
              >
                <img
                  src={project.coverImage}
                  alt={project.coverAlt[lang]}
                  className={`${styles.coverImg} ${coverFitClass}`}
                  loading={index < 2 ? "eager" : "lazy"}
                />
                <span className={styles.frameIndexBadge}>
                  {project.number} / {project.year}
                </span>
              </div>
            </div>
          </Link>
        </div>

        <div className={styles.infoCol}>
          <div className={styles.metaLine}>
            <span className={styles.metaNumber}>PROJECT {project.number}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.domain[lang]}</span>
          </div>

          <h3 className={styles.projectTitle}>
            <Link href={project.href} className={styles.projectTitleLink}>
              {project.title[lang]}
            </Link>
          </h3>

          <p className={styles.objective}>{project.objective[lang]}</p>

          <p className={styles.methods}>{project.methods}</p>

          <div className={styles.actions}>
            <Link href={project.href} className={styles.primaryAction}>
              {zh ? "查看案例" : "Learn More"} <span aria-hidden="true">→</span>
            </Link>

            {project.liveDemoHref ? (
              <Link href={project.liveDemoHref} className={styles.secondaryAction}>
                {project.liveDemoLabel?.[lang] ?? (zh ? "在线原型" : "Live Demo")}{" "}
                <span aria-hidden="true">↗</span>
              </Link>
            ) : null}

            {project.pdfHref ? (
              <a
                href={project.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryAction}
              >
                {project.pdfLabel?.[lang] ?? "PDF"} <span aria-hidden="true">↓</span>
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export function WorkGallerySection({
  lang,
  active = true,
  embedded = false,
  heading,
  filter,
  onBackToAbout,
}: {
  lang: Lang;
  active?: boolean;
  dark?: boolean;
  embedded?: boolean;
  projects?: readonly GalleryFixture[];
  heading?: string;
  filter?: {
    value: "all" | ProjectCategory;
    select: (value: "all" | ProjectCategory) => void;
  };
  onBackToAbout?: () => void;
}) {
  const zh = lang === "zh";
  const [localCategory, setLocalCategory] = useState<
    "all" | ProjectCategory
  >("all");
  const selectedCategory = filter?.value ?? localCategory;
  const setSelectedCategory = filter?.select ?? setLocalCategory;

  return (
    <section
      id={embedded ? "gallery" : "work"}
      className={`${styles.wallSection} ${embedded ? styles.wallSectionEmbedded : ""}`}
      data-gallery-active={active}
      aria-labelledby={embedded ? undefined : "work-gallery-title"}
      aria-label={embedded ? heading ?? (zh ? "精选作品" : "Selected Works") : undefined}
      lang={zh ? "zh-CN" : "en"}
    >
      {!embedded ? (
        <header className={styles.wallHeader}>
          <div className={styles.headerLeft}>
            <h2 id="work-gallery-title" className={styles.title}>
              {heading ?? (zh ? "精选作品" : "Selected Works")}
              <span className={styles.dot}>.</span>
            </h2>
            <span className={styles.count}>
              {String(PORTFOLIO_PROJECTS.length).padStart(2, "0")}{" "}
              {zh ? "个核心项目" : "Curated Works"}
            </span>
          </div>

          <nav className={styles.headerNav} aria-label="Gallery navigation">
            {onBackToAbout ? (
              <button type="button" onClick={onBackToAbout} className={styles.navBtn}>
                ← {zh ? "关于我" : "About"}
              </button>
            ) : (
              <Link href="/" className={styles.navBtn}>
                ← {zh ? "关于我" : "About"}
              </Link>
            )}
            <Link href="/resume" className={styles.navBtn}>
              {zh ? "履历" : "Resume"}
            </Link>
            <Link href="/contact" className={styles.navBtn}>
              {zh ? "联系" : "Contact"}
            </Link>
          </nav>
        </header>
      ) : null}

      <div
        className={`${styles.wallContainer} ${
          embedded ? styles.wallContainerEmbedded : ""
        }`}
      >
        {/* Minimal Category Filter Bar */}
        <div
          className={styles.filterBar}
          role="tablist"
          aria-label={zh ? "作品板块筛选" : "Filter works by track"}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`${styles.filterTab} ${
              selectedCategory === "all" ? styles.filterTabActive : ""
            }`}
          >
            <span>{zh ? "全部" : "All"}</span>
            <span className={styles.filterCount}>
              {String(PORTFOLIO_PROJECTS.length).padStart(2, "0")}
            </span>
          </button>

          {PROJECT_CATEGORIES.map((cat) => {
            const count = PORTFOLIO_PROJECTS.filter(
              (p) => p.category === cat.id,
            ).length;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat.id)}
                className={`${styles.filterTab} ${
                  isSelected ? styles.filterTabActive : ""
                }`}
              >
                <span>
                  {cat.index} · {cat.tabLabel[lang]}
                </span>
                <span className={styles.filterCount}>
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grouped by Distinct Track Sections */}
        <div className={styles.categoryGroups}>
          {PROJECT_CATEGORIES.filter(
            (cat) => selectedCategory === "all" || cat.id === selectedCategory,
          ).map((cat) => {
            const items = PORTFOLIO_PROJECTS.filter(
              (p) => p.category === cat.id,
            );
            return (
              <div key={cat.id} className={styles.categorySection}>
                <div className={styles.categoryHeader}>
                  <div className={styles.categoryHeaderLeft}>
                    <span className={styles.categoryIndex}>
                      {zh ? `板块 ${cat.index}` : `TRACK ${cat.index}`}
                    </span>
                    <h3 className={styles.categoryLabel}>{cat.label[lang]}</h3>
                  </div>
                  <span className={styles.categoryCount}>
                    {String(items.length).padStart(2, "0")}{" "}
                    {zh ? "项作品" : "WORKS"}
                  </span>
                </div>
                <div className={styles.rows}>
                  {items.map((project, idx) => (
                    <GalleryProjectRow
                      key={project.id}
                      project={project}
                      index={idx}
                      lang={lang}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {!embedded ? (
          <footer className={styles.bottomResumeBar}>
            <p className={styles.bottomLabel}>
              {zh
                ? "想了解更多经历、论文与简历详情？"
                : "Want to see full education, internships, and downloadable CVs?"}
            </p>
            <div className={styles.actions} style={{ marginTop: 0 }}>
              <Link href="/resume" className={styles.primaryAction}>
                {zh ? "查看履历与个人简介" : "Resume & About Me"}{" "}
                <span aria-hidden="true">→</span>
              </Link>
              <SocialIcons variant="dark" />
            </div>
          </footer>
        ) : null}
      </div>
    </section>
  );
}
