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
  embedded = false,
  externalLang,
  onLanguageChange,
  onExploreResume,
  onExploreWorks,
  onExploreContact,
}: {
  active?: boolean;
  deferIntro?: boolean;
  embedded?: boolean;
  externalLang?: 'en' | 'zh';
  onLanguageChange?: (lang: 'en' | 'zh') => void;
  onExploreResume?: () => void;
  onExploreWorks?: () => void;
  onExploreContact?: () => void;
} = {}) {
  const [lang, setLanguage] = useState<'en' | 'zh'>('en');
  const [revealed, setRevealed] = useState(letterCount);
  const complete = revealed >= letterCount;

  useEffect(() => {
    if (externalLang && externalLang !== lang) {
      setLanguage(externalLang);
    }
  }, [externalLang, lang]);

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
        id={embedded ? 'hero' : undefined}
        className={`${styles.hero} ${embedded ? styles.heroEmbedded : ''}`}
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
            {onExploreResume ? (
              <button type="button" onClick={onExploreResume} className={styles.navAction}>
                {zh ? '履历' : 'Resume'}
              </button>
            ) : (
              <Link href="/resume" className={styles.navAction}>
                {zh ? '履历' : 'Resume'}
              </Link>
            )}
            {onExploreWorks ? (
              <button type="button" onClick={onExploreWorks} className={styles.navAction}>
                {zh ? '项目' : 'Projects'}
              </button>
            ) : (
              <Link href="/#gallery" className={styles.navAction}>
                {zh ? '项目' : 'Projects'}
              </Link>
            )}
            {onExploreContact ? (
              <button type="button" onClick={onExploreContact} className={styles.navAction}>
                {zh ? '联系' : 'Contact'}
              </button>
            ) : (
              <Link href="/contact" className={styles.navAction}>
                {zh ? '联系' : 'Contact'}
              </Link>
            )}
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
                  ? '把混乱的城市、出行与用户问题拆成清晰逻辑，并亲手做出能验证的原型。'
                  : 'I turn messy urban, mobility, and user problems into clear logic—and build working prototypes to test them.'}
              </p>
              <p>
                {zh
                  ? '从五年规划设计训练与广州规划院一线调研起步，到在香港深入空间计量与交通网络分析，再进入长安汽车、自动驾驶观光车与 AI 初创团队担任产品。我习惯自己跑通从田野观察、Python/GIS 建模到状态规则定义与 Next.js / Three.js 原型落地的全过程，帮团队把模糊想法变成可以直接讨论和上线的方案。'
                  : 'With a foundation in urban planning, planning-institute fieldwork, and spatial data modeling, I moved into autonomous mobility and AI product teams at Changan Automobile, Velobotics, and Boolv. From framing chaotic user feedback and defining vehicle rules to coding Three.js and Next.js prototypes, I turn real-world complexity into tools teams can immediately test and ship.'}
              </p>
            </div>

            <div className={`${styles.information} ${complete ? styles.visible : ''}`}>
              <div>
                <h2>{zh ? '我能解决什么' : 'WHAT I DO'}</h2>
                <ul>
                  {(zh
                    ? ['复杂流程拆解与产品规则定义', '空间分析、路径优化与机器学习建模', '可交互 AI、语音与 3D 原型工程']
                    : ['Structure messy workflows & specs', 'Spatial analytics, routing & ML modeling', 'Interactive AI, voice & 3D prototyping']
                  ).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>{zh ? '过往履历' : 'EXPERIENCE'}</h2>
                <ul>
                  {(zh
                    ? ['智能出行 · 长安汽车 / 自动驾驶观光车', 'AI 与出海 · Boolv / 钛动科技', '城市与空间 · 广州规划院 / 华工 / 港大']
                    : ['Mobility · Changan Auto & Velobotics', 'AI & Growth · Boolv & TEC-DO', 'Urban & Spatial · GZPI · SCUT · HKU']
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
