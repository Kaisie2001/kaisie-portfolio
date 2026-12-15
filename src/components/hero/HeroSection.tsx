'use client';
import { useEffect, useRef, useState } from 'react';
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
      en: 'LENS STANDBY · SKETCH SELF',
      zh: '镜头待命 · 线稿素描',
    },
    title: {
      en: 'Through the viewfinder: click to meet the person behind the work.',
      zh: '穿过我的取景器：按一下快门，看看工作台之外真实的我。',
    },
    story: {
      en: 'Skip the resume buzzwords for a second. Each click on the shutter develops a real moment—how I walk through cities, stay curious outdoors, keep a beat, and unwind at home.',
      zh: '这一屏先不写简历头衔。每按一次左侧红色快门，镜头都会定格一个真实切面：我在香港街头捡到的浪漫、看展的审美、岩壁上的冲劲、鼓点节奏，还有家里的小狗。',
    },
  },
  {
    id: 'chalk-streets',
    index: '01',
    kind: 'image',
    src: '/images/hero/shutter-chalk.jpg',
    objectPosition: 'center center',
    tag: {
      en: 'FRAME 01 · CENTRAL & SHEUNG WAN',
      zh: '第 01 帧 · 中环与上环街头寻宝',
    },
    title: {
      en: 'Still a kid with dreams — collecting sidewalk chalk poems across Hong Kong.',
      zh: 'Still a kid with dreams：在石板路上收集城市里的小确幸。',
    },
    story: {
      en: 'On weekends I wander through Central and Sheung Wan hunting down tiny chalk notes scribbled on granite paving stones. Studying cities keeps my head in data; catching moments like these keeps my heart awake.',
      zh: '休息日喜欢在中环、上环穿街走巷，专门去找藏在石板砖上的粉色与白色粉笔字。做空间研究离不开地图与数字，但在街角发现这些直白的小浪漫，让我始终喜欢真实走近城市。',
    },
  },
  {
    id: 'gallery-gaze',
    index: '02',
    kind: 'image',
    src: '/images/hero/shutter-exhibition.jpg',
    objectPosition: 'center center',
    tag: {
      en: 'FRAME 02 · EXHIBITION & LIGHT',
      zh: '第 02 帧 · 展厅光影与空间审美',
    },
    title: {
      en: 'Quiet architecture, horizon slits, and how people pause inside light.',
      zh: '喜欢去美术馆看展：习惯留意光线、尺度，以及人停在空间里的样子。',
    },
    story: {
      en: 'Years of architectural training never quite turned off—I still notice museum proportions, horizon sightlines, and stillness in a dark room first. It shapes every interface, map, and visual story I put together.',
      zh: '五年建筑与规划训练养成了一双停不下来的眼睛——看展时总会先被暗室长窗的比例、海平面光线和人群剪影打动。这份对秩序与留白的直觉，也延续在我做的每一个界面和图表里。',
    },
  },
  {
    id: 'bouldering',
    index: '03',
    kind: 'image',
    src: '/images/hero/shutter-climbing.jpg',
    objectPosition: 'center 35%',
    tag: {
      en: 'FRAME 03 · BOULDERING WALL',
      zh: '第 03 帧 · 室内抱石与冲劲',
    },
    title: {
      en: 'Figuring out the next foothold one move at a time.',
      zh: '离开屏幕就去攀岩：找落脚点、试不同路线、跌下来再重来。',
    },
    story: {
      en: 'Off the keyboard, I climb walls and hit trails. Bouldering feels just like building something unfamiliar from scratch—you map out a route, commit to the reach, and adjust when your first guess slips.',
      zh: '平时喜欢运动、攀岩和往山海里跑。抱石特别像从零摸索一件陌生的新任务：先看清抓点与节奏，敢于把手伸出去，滑下来就换一条路线继续冲。',
    },
  },
  {
    id: 'studio-drums',
    index: '04',
    kind: 'video',
    src: '/videos/hero/shutter-drums.mp4',
    objectPosition: 'center center',
    tag: {
      en: 'FRAME 04 · LIVE STUDIO CLIP',
      zh: '第 04 帧 · 架子鼓 LIVE 节拍',
    },
    title: {
      en: 'Rock music, drum fills, and finding rhythm outside of code.',
      zh: '业余鼓手与摇滚乐迷：在四拍鼓点与镲片声里找回松弛感。',
    },
    story: {
      en: 'Give me a pair of drumsticks, a rock track, or an unfamiliar instrument to figure out—I have picked up drums, kalimba, and flute along the way. Rhythm clears mental noise faster than anything else.',
      zh: '特别喜欢听摇滚乐，自己摸索学会了架子鼓、拇指琴和吹笛子。比起一味绷紧，一段干脆利落的鼓点加花反而最能帮我把专注力和状态调回最佳频率。',
    },
  },
  {
    id: 'everyday-dog',
    index: '05',
    kind: 'image',
    src: '/images/hero/shutter-dog.jpg',
    objectPosition: 'center 25%',
    tag: {
      en: 'FRAME 05 · SOFT HOURS',
      zh: '第 05 帧 · 毛茸茸的温柔日常',
    },
    title: {
      en: 'Cats, dogs, warm company, and meeting every new chapter brightly.',
      zh: '工作与热浪之外的软乎乎日常：抱着小狗发呆，继续期待下一个新尝试。',
    },
    story: {
      en: 'No matter how technical a week gets, cuddling this fluffy cloud resets everything. Scroll down next to explore my education, work timeline, and the full project gallery.',
      zh: '不管这一周写了多少代码、跑了多少组空间模型，回家抱一抱这团白色小狗就能瞬间回血。接下来往下滑，就能继续看到我的完整履历与精选项目。',
    },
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
  const [lang, setLanguage] = useState<'en' | 'zh'>('en');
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

  useEffect(() => {
    return () => {
      if (shutterTimer.current !== undefined) clearTimeout(shutterTimer.current);
      if (shutterResetTimer.current !== undefined) clearTimeout(shutterResetTimer.current);
    };
  }, []);

  useEffect(() => { onLanguageChange?.(lang); }, [lang, onLanguageChange]);

  const setLang = (next: 'en' | 'zh') => {
    setLanguage(next);
    try { localStorage.setItem(languageKey, next); } catch {}
  };

  const triggerShutter = (targetIndex?: number) => {
    if (shutterTimer.current !== undefined) clearTimeout(shutterTimer.current);
    if (shutterResetTimer.current !== undefined) clearTimeout(shutterResetTimer.current);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
        aria-label="Cassy Wu — About"
        data-hero-version="4-shutter"
        data-animation-complete={complete}
        lang={zh ? 'zh-CN' : 'en'}
      >
        <header className={styles.header}>
          <span className={styles.name}>Cassy Wu</span>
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
                    label={zh ? 'Cassy Wu 的短发侧脸线稿，持续绘制' : 'Cassy Wu — continuously drawn short-bob side profile'}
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
                {zh
                  ? '城市系统 · 空间智能 · AI 与交互原型 —— 把复杂的城市与出行问题，做成可落地的空间分析与交互工具。'
                  : 'Urban Systems · Spatial Intelligence · AI & Interactive Prototyping — turning messy city & mobility challenges into testable tools.'}
              </p>
            </div>

            {/* Shutter-Synchronized Personal Narrative (only visible on snapped photo/video frames 01-05) */}
            {currentFrame.kind !== 'lineart' ? (
              <div className={`${styles.storyCard} ${complete ? styles.visible : ''}`}>
                <div key={currentFrame.id} className={styles.storyFade}>
                  <p className={styles.storyEyebrow}>{currentFrame.tag[lang]}</p>
                  <p className={styles.storyTitle}>{currentFrame.title[lang]}</p>
                  <p className={styles.storyBody}>{currentFrame.story[lang]}</p>
                </div>
              </div>
            ) : null}

            {/* Clean Connect Footer Strip */}
            <div className={`${styles.connectBar} ${complete ? styles.visible : ''}`}>
              <div className={styles.connectLeft}>
                <span className={styles.connectLabel}>{zh ? '找到我' : 'CONNECT'}</span>
                <SocialIcons variant="dark" />
              </div>
              {onExploreResume ? (
                <button
                  type="button"
                  onClick={onExploreResume}
                  className={styles.nextSectionBtn}
                  aria-label={zh ? '向下浏览履历与作品' : 'Scroll to Resume & Works'}
                  title={zh ? '向下浏览' : 'Scroll down'}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 3v10M8 13l-4-4M8 13l4-4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </HeroActivity.Provider>
  );
}
