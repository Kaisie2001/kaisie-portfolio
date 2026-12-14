"use client";

import Link from "next/link";
import type { GalleryFixture } from "./galleryFixtures";
import { PORTFOLIO_PROJECTS, type Lang } from "@/lib/projectsCatalog";
import { SocialIcons } from "@/components/SocialIcons";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import styles from "./HangingGallery.module.css";

const LIGHT_MAT_IDS = new Set([
  "heat-equity",
  "fresh-retail-ml",
  "urban-renewal-design",
  "hk-gba-spatial-analytics",
]);

export function WorkGallerySection({
  lang,
  active = true,
  embedded = false,
  heading,
  onBackToAbout,
}: {
  lang: Lang;
  active?: boolean;
  dark?: boolean;
  embedded?: boolean;
  projects?: readonly GalleryFixture[];
  heading?: string;
  onBackToAbout?: () => void;
}) {
  const zh = lang === "zh";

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
        <div className={styles.introBar}>
          <p className={styles.introText}>
            {zh
              ? "围绕空间智能、智慧城市与 ESG、智能出行与 AI 工作流的精选项目。点击挂画或简介即可进入完整案例拆解、交互原型或论文 PDF。"
              : "Selected works across spatial intelligence, smart city & ESG, autonomous mobility, and AI prototyping. Click any framed piece or summary to explore the full case study, live demo, or paper."}
          </p>
          <span className={styles.scrollHint}>
            {zh ? "↓ 向下浏览全部挂画" : "↓ Scroll to browse gallery"}
          </span>
        </div>

        <div className={styles.rows}>
          {PORTFOLIO_PROJECTS.map((project, index) => {
            const reversed = index % 2 === 1;
            const lightMat = LIGHT_MAT_IDS.has(project.id);
            const coverFitClass =
              project.coverFit === "contain" ? styles.coverContain : styles.coverCover;

            return (
              <ScrollReveal key={project.id} delayMs={reversed ? 70 : 0}>
                <article
                  className={`${styles.row} ${reversed ? styles.rowReversed : ""}`}
                >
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

                    {project.githubHref ? (
                      <a
                        href={project.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.secondaryAction}
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                  </div>
                </div>
                </article>
              </ScrollReveal>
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
                {zh ? "查看履历与个人简介" : "Resume & About Me"} <span aria-hidden="true">→</span>
              </Link>
              <SocialIcons variant="dark" />
            </div>
          </footer>
        ) : null}
      </div>
    </section>
  );
}
