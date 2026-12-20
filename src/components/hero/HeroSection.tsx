'use client';
import { SoundToggle, useSelectionSound } from "@/components/SelectionSound";
import { useEffect, useRef, useState } from 'react';
import { playground } from "@/lib/playground";
import Link from 'next/link';
import styles from './HeroSection.module.css';
import { LineArtPortrait } from './LineArtPortrait';
import { TranslationLens } from './TranslationLens';
import { KineticText } from './KineticText';
import { HeroActivity } from './HeroActivity';

const lines = ['CURIOUS', 'ACROSS DISCIPLINES.', 'FOCUSED ON', 'REAL PROBLEMS.'];
const seenKey = 'cassy-hero-v1-read';
const languageKey = 'portfolio-lang';
const letterCount = lines.reduce((sum, text) => sum + text.length, 0);

interface ShutterFrame {
  id: string;
  index: string;
  kind: 'lineart' | 'image' | 'video';
  src?: string;
  objectPosition?: string;
  tag: { en: string; zh: string };
  title: { en: string; zh: string };
  story: { en: string; zh: string };
  caption?: { en: string; zh: string };
}

const SHUTTER_FRAMES: readonly ShutterFrame[] = [
  {
    id: 'standby',
    index: '00',
    kind: 'lineart',
    tag: {
      en: 'STANDBY',
      zh: '镜头待命',
    },
    title: {
      en: '',
      zh: '',
    },
    story: {
      en: '',
      zh: '',
    },
  },
  {
    id: 'chalk-streets',
    index: '01',
    kind: 'image',
    src: '/images/hero/shutter-chalk.jpg',
    objectPosition: 'center center',
    tag: {
      en: '01 · CENTRAL & SHEUNG WAN',
      zh: '01 · 街头粉笔字',
    },
    title: {
      en: 'Collecting sidewalk chalk words around Central & Sheung Wan.',
      zh: '在中环和上环的街角收集地砖上的粉笔字。',
    },
    story: { en: '', zh: '' },
  },
  {
    id: 'gallery-gaze',
    index: '02',
    kind: 'image',
    src: '/images/hero/shutter-exhibition.jpg',
    objectPosition: 'center center',
    tag: {
      en: '02 · WEST KOWLOON',
      zh: '02 · 看展',
    },
    title: {
      en: 'At the Ryuichi Sakamoto sound-and-light exhibition in West Kowloon.',
      zh: '在西九龙看坂本龙一的装置展。',
    },
    story: { en: '', zh: '' },
  },
  {
    id: 'bouldering',
    index: '03',
    kind: 'image',
    src: '/images/hero/shutter-climbing.jpg',
    objectPosition: 'center 35%',
    tag: {
      en: '03 · BOULDERING',
      zh: '03 · 攀岩',
    },
    title: {
      en: 'Trying a new route up the climbing wall.',
      zh: '在攀岩馆攀岩。',
    },
    story: { en: '', zh: '' },
  },
  {
    id: 'studio-drums',
    index: '04',
    kind: 'video',
    src: '/videos/hero/shutter-drums.mp4',
    objectPosition: 'center center',
    tag: {
      en: '04 · DRUMS',
      zh: '04 · 打架子鼓',
    },
    title: {
      en: 'Playing drums at the practice room.',
      zh: '在琴房打架子鼓。',
    },
    story: { en: '', zh: '' },
  },
  {
    id: 'everyday-dog',
    index: '05',
    kind: 'image',
    src: '/images/hero/shutter-dog.jpg',
    objectPosition: 'center 25%',
    tag: {
      en: '05 · DOG',
      zh: '05 · 小狗',
    },
    title: {
      en: 'Hanging out at home with my dog.',
      zh: '在家陪我的小狗。',
    },
    story: { en: '', zh: '' },
  },
];

const IRIS_BLADES = Array.from({ length: 10 }, (_, i) => i * 36);

function playMechanicalShutter() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const click = (offsetSec: number, gainPeak: number, freq: number) => {
      const len = Math.floor(ctx.sampleRate * 0.032);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.0055));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = 1.6;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainPeak, ctx.currentTime + offsetSec);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offsetSec + 0.03);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(ctx.currentTime + offsetSec);
    };
    click(0, 0.22, 2400);
    click(0.135, 0.16, 1750);
    setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 350);
  } catch {
    /* Web Audio unavailable or blocked */
  }
}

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
  const { enabled: soundEnabled } = useSelectionSound();
  const [internalLang, setInternalLang] = useState<'en' | 'zh'>('en');
  const lang = externalLang ?? internalLang;
  const [revealed, setRevealed] = useState(letterCount);
  const [frameIndex, setFrameIndex] = useState(0);
  const [shutterCount, setShutterCount] = useState(0);
  const [shutterActive, setShutterActive] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const shutterTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const shutterResetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement>(null);
  const complete = revealed >= letterCount;

  useEffect(() => {
    if (deferIntro) return;
    if (externalLang === undefined) {
      try {
        const saved = localStorage.getItem(languageKey);
        if (saved === 'en' || saved === 'zh') setInternalLang(saved);
      } catch { /* Storage can be disabled in private browsing. */ }
    }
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

  useEffect(() => {
    return () => {
      if (shutterTimer.current !== undefined) clearTimeout(shutterTimer.current);
      if (shutterResetTimer.current !== undefined) clearTimeout(shutterResetTimer.current);
    };
  }, []);

  const setLang = (next: 'en' | 'zh') => {
    if (externalLang === undefined) {
      setInternalLang(next);
      try { localStorage.setItem(languageKey, next); } catch {}
    }
    onLanguageChange?.(next);
  };

  const triggerShutter = (targetIndex?: number) => {
    if (shutterTimer.current !== undefined) clearTimeout(shutterTimer.current);
    if (shutterResetTimer.current !== undefined) clearTimeout(shutterResetTimer.current);
    if (soundEnabled && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      playMechanicalShutter();
    }
    setShutterCount((c) => c + 1);
    setShutterActive(true);
    shutterTimer.current = setTimeout(() => {
      setFrameIndex((prev) =>
        typeof targetIndex === 'number'
          ? targetIndex
          : (prev + 1) % SHUTTER_FRAMES.length,
      );
    }, 135);
    shutterResetTimer.current = setTimeout(() => {
      setShutterActive(false);
    }, 410);
  };

  const zh = lang === 'zh';
  const currentFrame = SHUTTER_FRAMES[frameIndex];

  return (
    <HeroActivity.Provider value={active}>
      <link rel="stylesheet" href="/fonts/hero/misans.css" precedence="default" />
      <section
        id={embedded ? 'hero' : undefined}
        className={`${styles.hero} ${embedded ? styles.heroEmbedded : ''}`}
        aria-label="Kathy Wu — About"
        data-hero-version="4-shutter"
        data-animation-complete={complete}
        lang={zh ? 'zh-CN' : 'en'}
      >
        <header className={styles.header}>
          <span className={styles.name}>Kathy Wu</span>
          <nav data-selection-sound className={styles.topNav} aria-label="Primary">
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
            <Link href={playground.href} className={styles.navAction}>
              {zh ? playground.zh : playground.en}
            </Link>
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
          <div className={styles.languages}>
            <SoundToggle />
            <button type="button" aria-pressed={!zh} onClick={() => setLang('en')}>EN</button>
            <span>/</span>
            <button type="button" aria-pressed={zh} onClick={() => setLang('zh')}>中文</button>
          </div>
        </header>

        <div className={styles.composition}>
          <div className={styles.portraitArea}>
            <div className={styles.viewfinderColumn}>
              <div
                className={`${styles.portraitStage} ${styles.lensFrame} ${
                  currentFrame.kind === 'lineart' ? styles.lineStage : styles.photoLensStage
                } ${shutterActive ? styles.shutterSnapping : ''}`}
                onClick={currentFrame.kind !== 'lineart' ? () => triggerShutter() : undefined}
                role={currentFrame.kind !== 'lineart' ? 'button' : undefined}
                tabIndex={currentFrame.kind !== 'lineart' ? 0 : undefined}
                onKeyDown={
                  currentFrame.kind !== 'lineart'
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          triggerShutter();
                        }
                      }
                    : undefined
                }
                aria-label={
                  currentFrame.kind !== 'lineart'
                    ? zh
                      ? '按下快门切换到下一张生活切片'
                      : 'Click lens to snap next frame'
                    : undefined
                }
              >
                {/* Optical lens alignment tick */}
                <span className={styles.lensTickTop} aria-hidden="true" />

                {currentFrame.kind === 'lineart' ? (
                  <LineArtPortrait
                    language={zh ? 'zh' : 'en'}
                    label={zh ? 'Kathy Wu 的短发侧脸线稿，持续绘制' : 'Kathy Wu — continuously drawn short-bob side profile'}
                  />
                ) : currentFrame.kind === 'video' && currentFrame.src ? (
                  <div className={styles.lensMediaClip}>
                    <video
                      ref={videoRef}
                      key={currentFrame.src}
                      src={currentFrame.src}
                      autoPlay
                      loop
                      muted={videoMuted}
                      playsInline
                      className={styles.lensMediaImg}
                      style={{ objectPosition: currentFrame.objectPosition ?? 'center' }}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setVideoMuted((m) => !m);
                      }}
                      className={styles.audioToggleBtn}
                      aria-label={videoMuted ? (zh ? '开启鼓声' : 'Unmute audio') : (zh ? '静音' : 'Mute audio')}
                    >
                      {videoMuted ? (zh ? '🔇 听鼓声' : '🔇 Sound') : (zh ? '🔊 播放中' : '🔊 Live')}
                    </button>
                  </div>
                ) : currentFrame.src ? (
                  <div className={styles.lensMediaClip}>
                    <img
                      key={currentFrame.src}
                      src={currentFrame.src}
                      alt={currentFrame.title[lang]}
                      className={styles.lensMediaImg}
                      style={{ objectPosition: currentFrame.objectPosition ?? 'center' }}
                    />
                  </div>
                ) : null}

                {/* Mechanical 10-blade aperture iris + exposure flash overlay */}
                {shutterActive ? (
                  <svg
                    key={shutterCount}
                    viewBox="0 0 200 200"
                    className={styles.shutterIrisSvg}
                    aria-hidden="true"
                  >
                    {IRIS_BLADES.map((deg) => (
                      <g key={deg} transform={`rotate(${deg} 100 100)`}>
                        <polygon
                          points="215,74 82,88 148,182 218,138"
                          className={styles.shutterBlade}
                        />
                      </g>
                    ))}
                  </svg>
                ) : null}
                <div
                  key={`flash-${shutterCount}`}
                  className={`${styles.shutterFlash} ${shutterActive ? styles.shutterFlashActive : ''}`}
                  aria-hidden="true"
                />
              </div>

              {/* Compact Mechanical Shutter Trigger + Subdued Frame Dots */}
              <div className={styles.shutterDeck}>
                <button
                  type="button"
                  onClick={() => triggerShutter()}
                  className={styles.shutterButton}
                  aria-label={zh ? '按下快门切换画面' : 'Press camera shutter'}
                  title={zh ? '按下快门' : 'Shutter'}
                >
                  <span className={styles.shutterRedCore} aria-hidden="true" />
                </button>

                <div
                  className={styles.frameDots}
                  role="tablist"
                  aria-label={zh ? '选择快门画面' : 'Select camera frame'}
                >
                  {SHUTTER_FRAMES.map((frame, idx) => (
                    <button
                      key={frame.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === frameIndex}
                      aria-label={frame.tag[lang]}
                      title={frame.tag[lang]}
                      onClick={() => {
                        if (idx !== frameIndex) triggerShutter(idx);
                      }}
                      className={`${styles.frameDot} ${
                        idx === frameIndex ? styles.frameDotActive : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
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

            {/* Clear Constant Positioning Statement directly below big headline */}
            <div className={`${styles.positioningWrap} ${complete ? styles.visible : ''}`}>
              <p className={styles.positioningText}>
                {zh ? (
                  <>我关注城市环境中的出行行为与人机交互，通过空间研究、<span className="whitespace-nowrap">产品设计</span>与 AI 交互原型，探索技术如何回应日常生活中的真实需求。</>
                ) : (
                  <>My work explores how people move through cities and interact with technology, drawing on spatial research, <span className="whitespace-nowrap">product design</span> and interactive AI prototyping.</>
                )}
              </p>
            </div>

            {/* Shutter-Synchronized Personal Narrative (only visible on snapped photo/video frames 01-05) */}
            {currentFrame.kind !== 'lineart' ? (
              <div className={`${styles.storyCard} ${complete ? styles.visible : ''}`}>
                <div key={currentFrame.id} className={styles.storyFade}>
                  <p className={styles.storyEyebrow}>{currentFrame.tag[lang]}</p>
                  <p className={styles.storyTitle}>{currentFrame.title[lang]}</p>
                  {currentFrame.story[lang] ? (
                    <p className={styles.storyBody}>{currentFrame.story[lang]}</p>
                  ) : null}
                </div>
              </div>
            ) : null}

          </div>
        </div>
      </section>
    </HeroActivity.Provider>
  );
}
