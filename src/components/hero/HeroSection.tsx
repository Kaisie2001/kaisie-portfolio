'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './HeroSection.module.css';
import { LineArtPortrait } from './LineArtPortrait';
import { TranslationLens } from './TranslationLens';
import { KineticText } from './KineticText';
import { HeroActivity } from './HeroActivity';
import { SocialIcons } from '@/components/SocialIcons';

const lines = ['CURIOUS', 'ACROSS DISCIPLINES.', 'FOCUSED ON', 'REAL PROBLEMS.'];
const seenKey = 'cassy-hero-v1-read';
const languageKey = 'portfolio-lang';
const letterCount = lines.reduce((sum, text) => sum + text.length, 0);

export function HeroSection({
  active = true,
  deferIntro = false,
  onLanguageChange,
  onExploreWorks,
}: {
  active?: boolean;
  deferIntro?: boolean;
  onLanguageChange?: (lang: 'en' | 'zh') => void;
  onExploreWorks?: () => void;
} = {}) {
  const [lang, setLanguage] = useState<'en' | 'zh'>('en');
  const [revealed, setRevealed] = useState(letterCount);
  const complete = revealed >= letterCount;

  useEffect(() => {
    if (deferIntro) return;
    try {
      const saved = localStorage.getItem(languageKey);
      if (saved === 'en' || saved === 'zh') setLanguage(saved);
    } catch { /* Storage can be disabled in private browsing. */ }
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    const finish = () => {
      if (timer !== undefined) clearTimeout(timer);
      setRevealed(letterCount);
      try { localStorage.setItem(seenKey, '1'); } catch {}
    };
    if (!active) { finish(); return; }
    let seen = false;
    try { seen = localStorage.getItem(seenKey) === '1'; } catch {}
    if (!seen && !media.matches) {
      setRevealed(0);
      let count = 0;
      const boundaries = lines.slice(0, -1).map((_, index) =>
        lines.slice(0, index + 1).reduce((sum, text) => sum + text.length, 0));
      const tick = () => {
        if (cancelled) return;
        count += 1;
        setRevealed(count);
        if (count >= letterCount) finish();
        else timer = setTimeout(tick, boundaries.includes(count) ? 120 : 22);
      };
      timer = setTimeout(tick, 120);
    }
    const change = () => { if (media.matches) finish(); };
    media.addEventListener('change', change);
    return () => {
      cancelled = true;
      if (timer !== undefined) clearTimeout(timer);
      media.removeEventListener('change', change);
    };
  }, [active, deferIntro]);

  useEffect(() => { onLanguageChange?.(lang); }, [lang, onLanguageChange]);

  const setLang = (next: 'en' | 'zh') => {
    setLanguage(next);
    try { localStorage.setItem(languageKey, next); } catch {}
  };

  const zh = lang === 'zh';

  return (
    <HeroActivity.Provider value={active}>
      <link rel="stylesheet" href="/fonts/hero/misans.css" precedence="default" />
      <section
        className={styles.hero}
        aria-label="Cassy Wu — About"
        data-hero-version="3-phase2"
        data-animation-complete={complete}
        lang={zh ? 'zh-CN' : 'en'}
      >
        <header className={styles.header}>
          <span className={styles.name}>Cassy Wu</span>
          <span className={styles.discipline}>
            {zh
              ? 'AI 解决方案 · 空间智能 · 智慧城市与出行'
              : 'AI SOLUTIONS · SPATIAL INTELLIGENCE · SMART CITY & MOBILITY'}
          </span>
          <nav className={styles.topNav} aria-label="Primary">
            {onExploreWorks ? (
              <button type="button" onClick={onExploreWorks} className={styles.navAction}>
                {zh ? '项目' : 'Projects'}
              </button>
            ) : (
              <Link href="/#gallery" className={styles.navAction}>
                {zh ? '项目' : 'Projects'}
              </Link>
            )}
            <Link href="/resume" className={styles.navAction}>
              {zh ? '履历' : 'Resume'}
            </Link>
            <Link href="/contact" className={styles.navAction}>
              {zh ? '联系' : 'Contact'}
            </Link>
          </nav>
          <div className={styles.languages} aria-label="Language">
            <button type="button" aria-pressed={!zh} onClick={() => setLang('en')}>EN</button>
            <span>/</span>
            <button type="button" aria-pressed={zh} onClick={() => setLang('zh')}>中文</button>
          </div>
        </header>

        <div className={styles.composition}>
          <div className={styles.portraitArea}>
            <div className={`${styles.portraitStage} ${styles.lineStage}`}>
              <LineArtPortrait
                language={zh ? 'zh' : 'en'}
                label={zh ? 'Cassy Wu 的短发侧脸线稿，持续绘制' : 'Cassy Wu — continuously drawn short-bob side profile'}
              />
            </div>
          </div>

          <div className={styles.editorial}>
            <TranslationLens className={styles.title}>
              {lines.map((text, index) => (
                <span
                  key={text}
                  data-lens-phrase={index}
                  className={`${styles.line} ${index > 1 ? styles.red : ''}`}
                  aria-hidden="true"
                >
                  <KineticText
                    text={text}
                    shown={Math.max(
                      0,
                      revealed - lines.slice(0, index).reduce((sum, value) => sum + value.length, 0),
                    )}
                  />
                </span>
              ))}
            </TranslationLens>

            <div className={`${styles.intro} ${complete ? styles.visible : ''}`}>
              <p className={styles.tagline}>
                {zh
                  ? '受过物理城市设计的系统训练，同时具备构建数字与 AI 原型的工程实现能力。'
                  : 'Trained to design physical cities, wired to build digital solutions.'}
              </p>
              <p>
                {zh
                  ? '香港大学数字城市管理硕士（Distinction）× 华南理工城乡规划工学士。立足香港（IANG），把空间智能、智慧出行与 AI 工作流转化为清晰逻辑与可验证原型。'
                  : 'HKU MSc in Digital Urban Management (Distinction) & SCUT BEng in Urban Planning. Based in Hong Kong (IANG), turning spatial analytics, smart mobility, and AI workflows into clear logic and testable prototypes.'}
              </p>
            </div>

            <div className={`${styles.information} ${complete ? styles.visible : ''}`}>
              <div>
                <h2>{zh ? '核心方向' : 'FOCUS'}</h2>
                <ul>
                  {(zh
                    ? ['AI 解决方案与原型', '空间智能', '智慧城市与智能出行']
                    : ['AI Solutions & Prototyping', 'Spatial Intelligence', 'Smart City & Mobility']
                  ).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>{zh ? '教育背景' : 'BACKGROUND'}</h2>
                <ul>
                  {(zh
                    ? ['香港大学 · 数字城市管理 (Distinction)', '华南理工大学 · 城乡规划工学士', 'English / 粤语 / 普通话 / 日语 N2']
                    : ['HKU · MSc Digital Urban Mgmt', 'SCUT · BEng Urban Planning', 'EN / Cantonese / Mandarin / JP N2']
                  ).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>{zh ? '社交与联系' : 'CONNECT'}</h2>
                <div className={styles.iconRow}>
                  <SocialIcons variant="dark" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </HeroActivity.Provider>
  );
}
