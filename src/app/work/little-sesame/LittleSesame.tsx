"use client";

import Image from "next/image";
import { playground, sesame } from "@/lib/playground";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import s from "./sesame.module.css";

const stills = {
  breakfast: [920, 1227], pieces: [1200, 1136], palette: [1360, 954],
  sketch: [730, 912], expressions: [1680, 716], poster: [1440, 1800],
  type: [1080, 675],
} as const;

function Still({ name, alt }: { name: keyof typeof stills; alt: string }) {
  const [width, height] = stills[name];
  return <Image unoptimized src={`/sesame/${name}.webp`} alt={alt} width={width} height={height} />;
}

function Study({ clip, label }: {
  clip: "winding" | "snowfall" | "crack" | "spill" | "roll" | "peek";
  label: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const manualPause = useRef(false);
  const { lang } = useLanguage();
  const action = lang === "zh" ? playing ? "暂停" : "播放" : playing ? "Pause" : "Play";

  useEffect(() => {
    const el = video.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!visible || motion.matches || document.hidden || manualPause.current) el.pause();
      else void el.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.25 });
    observer.observe(el);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <button type="button" className={s.clip} aria-label={action + " · " + label}
      onClick={() => {
        const el = video.current!;
        manualPause.current = !el.paused;
        if (el.paused) void el.play().catch(() => {});
        else el.pause();
      }}>
      <video ref={video} muted loop playsInline preload="none" poster={`/sesame/${clip}.webp`}
        src={`/sesame/${clip}.mp4`} width={clip === "peek" ? 560 : clip === "roll" ? 480 : 400}
        height={clip === "peek" ? 345 : clip === "roll" ? 508 : 500}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <span className={s.toggle} aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
    </button>
  );
}

function Heading({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return <div className={s.heading}>
    <div><span className={s.kicker}>{index}</span><h2>{title}</h2></div>
    <div className={s.copy}>{children}</div>
  </div>;
}

export function LittleSesame() {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const t = (cn: string, en: string) => zh ? cn : en;
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    document.title = sesame[lang] + " — Kathy Wu";
  }, [lang]);

  function play() {
    dialog.current?.showModal();
    void film.current?.play().catch(() => {});
  }

  const watch = <button className={s.watch} type="button" onClick={play} aria-haspopup="dialog">
    <span aria-hidden="true">▶</span>{t("播放短片", "Watch the film")} <small>01:05</small>
  </button>;
  const back = <Link className={s.back} href={playground.href}>← {t("返回创作游乐场", "Back to Playground")}</Link>;

  return (
    <article className={s.page} lang={zh ? "zh-CN" : "en"}>
      <header className={s.cover}>
        <div className={s.wrap}>
          <div className={s.top}>{back}<span className={s.kicker}>{t("动画短片", "Animated short")} · 2026</span></div>
          <div className={s.hero}>
            <div>
              <h1>{zh ? <><em>vibe</em>了一个<wbr />圣诞小短片</> : <>I <em>vibe-coded</em> a Christmas short</>}</h1>
              {watch}
            </div>
            <Study clip="winding" label={t("小芝麻把自己绕紧", "Little Sesame winding himself up")} />
          </div>
          <div className={s.bottom}><a href="#breakfast">{t("看看灵感从哪来", "The idea behind the film")} ↓</a>
            <span className={s.kicker}>Kathy Wu</span></div>
        </div>
      </header>

      <section className={s.wrap} id="breakfast">
        <Heading index={t("01 / 灵感", "01 / The idea")} title={t("早餐时的一场雪", "It started at breakfast")}>
          <p>{t("健身减脂那阵子，我每天早餐都吃鸡蛋。快到圣诞节了，有天看着刚剥下来的碎蛋壳，我想，要是它们从天上飘下来，像不像一场雪？",
            "I was working out and eating eggs every morning. Just before Christmas, I looked at the bits of shell from breakfast and wondered how they’d look falling like snow.")}</p>
          <p>{t("圣诞节过了就是元旦，我又惦记起了热乎乎的黑芝麻汤圆。雪球和汤圆长得那么像，干脆让一颗雪球露馅吧。",
            "Christmas got me thinking about New Year’s Day and the warm black sesame rice balls I crave then. They look just like snowballs. What if one sprang a leak?")}</p>
        </Heading>
        <div className={s.materials}>
          <figure><Still name="breakfast" alt={t("滤篮里剥下来的鸡蛋壳", "Broken eggshells in my kitchen colander")} />
            <figcaption>{t("刚剥下来的蛋壳", "Freshly peeled shells")}</figcaption></figure>
          <figure><Still name="pieces" alt={t("按形状分开的蛋壳碎片", "Isolated fragments with curved edges and sharp points")} />
            <figcaption>{t("蛋壳剪影", "Shell cutouts")}</figcaption></figure>
          <figure><Still name="palette" alt={t("二十四片暖橙、淡黄和白色的手绘蛋壳", "Twenty-four illustrated fragments in warm orange, pale yellow and white")} />
            <figcaption>{t("手绘蛋壳", "Painted shells")}</figcaption></figure>
        </div>
      </section>

      <section className={s.dark}>
        <div className={s.wrap}>
          <Heading index={t("02 / 分镜", "02 / Storyboards")} title={t("有一片雪掉反了", "One flake falls up")}>
            <p>{t("漫天的雪都往下落，偏有一片蛋壳往上飞。我想，既然雪是蛋壳变的，那雪球里也能孵出个小家伙吧？",
              "I wanted one shell to fly up through the falling snow. That gave me an idea. What if a snowball could hatch like an egg?")}</p>
          </Heading>
          <div className={s.pair}>
            <figure><Study clip="snowfall" label={t("蛋壳逆行，聚成雪球", "The rising shell and the snowball")} />
              <figcaption>{t("一片蛋壳穿过雪幕", "A shell flies through the flurry")}</figcaption></figure>
            <figure><Study clip="crack" label={t("雪球裂开，小芝麻诞生", "Little Sesame hatches")} />
              <figcaption>{t("雪球破壳，芝麻馅站了起来", "The filling gets to its feet")}</figcaption></figure>
          </div>
        </div>
      </section>

      <section className={s.wrap}>
        <Heading index={t("03 / 角色", "03 / Character")} title={t("哎呀，漏馅了！", "Oops. A leak!")}>
          <p>{t("我想让小芝麻连站着不动的时候都很忙。他是一团松松紧紧的铅笔线，得时刻把自己捆好，免得漏馅。",
            "I wanted Little Sesame to look busy even when he’s standing still. He’s a pencil scribble, forever winding himself up to keep the filling in.")}</p>
        </Heading>
        <div className={s.character}>
          <figure><Still name="sketch" alt={t("光滑的墨滴造型和细线手脚", "Early silhouette with a glossy highlight and wiry limbs")} />
            <figcaption>{t("初稿 / 一滴墨", "First sketch / A drop of ink")}</figcaption></figure>
          <figure><Study clip="spill" label={t("搓起漏出来的馅，脚尖挑起最后一滴", "Scooping up the ink and kicking the last drop into his mouth")} />
            <figcaption>{t("一滴都不能少", "Every drop counts")}</figcaption></figure>
        </div>
        <figure className={s.sheet}><Still name="expressions" alt={t("铅笔线团小芝麻的三种姿态", "Three poses of Little Sesame drawn as a bundle of pencil lines")} />
          <figcaption>{t("造型定稿 / 一团会动的铅笔线", "Character sheet / Wound up tight")}</figcaption></figure>
      </section>

      <section className={s.snow}>
        <div className={s.wrap}>
          <Heading index={t("04 / 尾声", "04 / The ending")} title={t("树干怎么跑了？", "There goes the trunk")}>
            <p>{t("我想把圣诞树藏在小芝麻滚过的路里。等大家认出那棵树，树干就偷偷溜了。",
              "I hid a Christmas tree in the trail Little Sesame leaves in the snow. Just as you spot the tree, the trunk sneaks off.")}</p>
          </Heading>
          <div className={s.tracks}>
            <figure><Study clip="roll" label={t("贴地看细雪裹上小芝麻", "Snow gathers as he rolls")} />
              <figcaption>{t("雪一粒粒裹上来", "Picking up snow")}</figcaption></figure>
            <figure><Study clip="peek" label={t("树干逃跑又探头", "The runaway trunk peeks back in")} />
              <figcaption>{t("回来补一句祝福", "Back for one more wish")}</figcaption></figure>
          </div>
        </div>
      </section>

      <section className={s.red}>
        <div className={s.wrap}>
          <div className={s.poster}>
            <a href="/sesame/poster.webp" target="_blank" rel="noopener noreferrer">
              <Still name="poster" alt={t("在新窗口打开完整的 Merry Christmas 蛋壳拼贴海报", "Open the full Merry Christmas eggshell poster in a new window")} />
            </a>
            <div>
              <span className={s.kicker}>{t("05 / 海报与字形", "05 / Poster & lettering")}</span>
              <h2>{t("谁偷了 i 的点？", "Who stole the dot?")}</h2>
              <p>{t("半个蛋壳侧过来，正好是个 C。我顺着碎片的弧度和缺口拼出 Merry Christmas，偏偏小芝麻偷走了 i 上的点。",
                "Half an eggshell turned sideways made a perfect C. I let the curves and cracks shape the rest of Merry Christmas. Then Little Sesame stole the dot over the i.")}</p>
              <a className={s.detail} href="/sesame/type.webp" target="_blank" rel="noopener noreferrer">{t("放大看蛋壳字形", "See the lettering up close")} ↗</a>
            </div>
          </div>
        </div>
      </section>
      <footer className={s.wrap}>
        <div className={s.credits}>
          <div>
            <p>{t("创意、摄影、角色与分镜、剪辑及声音设计", "Concept, photography, character, storyboards, edit & sound")} · Kathy Wu</p>
            <p>{t("使用 AI 辅助插画与动画制作", "AI-assisted illustration and animation")}</p>
            <p>{t("尤克里里演奏", "Ukulele")} · {t("名渡山遼", "Ryo Natoyama")} — All I Want for Christmas Is You</p>
          </div>
          {watch}
        </div>
        {back}
      </footer>
      <dialog className={s.dialog} ref={dialog} aria-label={sesame[lang]}
        onClose={() => film.current?.pause()}
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        <button type="button" aria-label={t("关闭", "Close")} onClick={() => dialog.current?.close()}>×</button>
        <video controls playsInline preload="none" ref={film} poster="/sesame/little-sesame.webp"
          src="/sesame/film.mp4" aria-label={t("小芝麻，尤克里里与破壳声版，无对白", "Little Sesame with ukulele and shell sounds, no dialogue")} />
      </dialog>
    </article>
  );
}
