"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./GlassMarble.module.css";
import { GlobeNote } from "./GlobeNote";

export function GlassMarble({ zh }: { zh: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const lane = track.current!;
    const button = ball.current!;
    const modal = dialog.current!;
    if (process.env.NODE_ENV === "development" &&
        new URLSearchParams(location.search).get("preview") === "note" && !modal.open) {
      button.click();
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let pressed = false;
    let frame = 0;
    let last = 0;
    let elapsed = 0;

    function tick(now: number) {
      elapsed = (elapsed + Math.min(now - last, 48)) % 11500;
      last = now;
      const t = elapsed / 1000;
      // Each collision reduces both the flight time and the peak height.
      let height = 0;
      if (t < .48) height = 76 * (1 - (t / .48) ** 2);
      else if (t < .98) height = 21 * (1 - ((t - .73) / .25) ** 2);
      else if (t < 1.24) height = 5.6 * (1 - ((t - 1.11) / .13) ** 2);
      else if (t < 1.36) height = 1.2 * (1 - ((t - 1.3) / .06) ** 2);

      const distance = lane.clientWidth - button.offsetWidth;
      const progress = 1 - (1 - Math.min(t / 7.5, 1)) ** 2;
      const x = distance * (.12 + .83 * progress);
      button.style.transform = `translate3d(${x}px, ${-height}px, 0)`;
      button.style.setProperty("--spin", `${2 * x / button.offsetWidth}rad`);
      button.style.setProperty("--shadow", `${height}px`);
      button.style.opacity = String(Math.min(1, t * 6, (11.5 - t) * 1.6));
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (reduced.matches) {
        button.removeAttribute("style");
        return;
      }
      if (!visible || pressed || document.hidden || modal.open || button.matches(":focus-visible") ||
        (matchMedia("(hover: hover)").matches && button.matches(":hover"))) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .5;
      sync();
    }, { threshold: .5 });
    observer.observe(lane);
    modal.addEventListener("close", sync);
    modal.addEventListener("focusin", sync);
    function press(event: PointerEvent) {
      if (event.pointerType !== "touch") return;
      pressed = event.type === "pointerdown";
      sync();
    }
    const touches = ["pointerdown", "pointerup", "pointercancel"] as const;
    touches.forEach(event => button.addEventListener(event, press));
    const events = ["pointerenter", "pointerleave", "focus", "blur"];
    events.forEach(event => button.addEventListener(event, sync));
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      modal.removeEventListener("close", sync);
      modal.removeEventListener("focusin", sync);
      cancelAnimationFrame(frame);
      touches.forEach(event => button.removeEventListener(event, press));
      events.forEach(event => button.removeEventListener(event, sync));
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className={styles.track} ref={track}>
      <button
        ref={ball}
        type="button"
        aria-label={zh ? "探索玻璃地球" : "Explore the glass globe"}
        aria-haspopup="dialog"
        className={styles.ball}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <span className={styles.glass}><span className={styles.core} /></span>
      </button>
      <dialog
        ref={dialog}
        aria-label={zh ? "玻璃地球" : "Glass globe"}
        className={styles.dialog}
        onClose={event => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div aria-hidden="true" className={styles.skyGrid} />
        {open && <GlobeNote zh={zh} />}
        <button type="button" className={styles.close} aria-label={zh ? "关闭" : "Close"}
          onClick={() => dialog.current?.close()}>×</button>
      </dialog>
    </div>
  );
}
