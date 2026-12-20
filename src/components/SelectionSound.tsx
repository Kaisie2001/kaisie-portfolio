"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const storageKey = "portfolio-ui-sound";
const SoundContext = createContext({ enabled: true, toggle: () => {} });

export function useSelectionSound() {
  return useContext(SoundContext);
}

// A soft detent followed by a much smaller spring return.
function makeClick(ctx: AudioContext) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.065), ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  function tap(t: number) {
    if (t < 0) return 0;
    const envelope = (1 - Math.exp(-t * 3200)) * Math.exp(-t * 170);
    return envelope * (0.045 * Math.sin(2 * Math.PI * 540 * t)
      + 0.025 * Math.sin(2 * Math.PI * 1270 * t)
      + 0.011 * (Math.random() * 2 - 1));
  }
  for (let i = 0; i < samples.length; i++) {
    const t = i / ctx.sampleRate;
    samples[i] = tap(t) + 0.45 * tap((t - 0.019) * 1.15);
  }
  return buffer;
}

export function SelectionSoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);
  useEffect(() => {
    try { setEnabled(localStorage.getItem(storageKey) !== "off"); } catch {}
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let ctx: AudioContext | undefined;
    let buffer: AudioBuffer | undefined;
    let lastClick = -Infinity;
    function onSelect(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const control = event.target.closest("a[href], button:enabled");
      if (!control?.closest("[data-selection-sound], #gallery, #playground") || control.matches('[aria-current="page"]')) return;
      const now = performance.now();
      if (now - lastClick < 100) return;
      lastClick = now;
      try {
        ctx ??= new AudioContext();
        if (ctx.state === "suspended") void ctx.resume().catch(() => {});
        buffer ??= makeClick(ctx);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start();
      } catch { /* Navigation also works without Web Audio. */ }
    }
    document.addEventListener("click", onSelect, true);
    return () => {
      document.removeEventListener("click", onSelect, true);
      void ctx?.close().catch(() => {});
    };
  }, [enabled]);

  function toggle() {
    setEnabled(!enabled);
    try { localStorage.setItem(storageKey, enabled ? "off" : "on"); } catch {}
  }

  return <SoundContext.Provider value={{ enabled, toggle }}>{children}</SoundContext.Provider>;
}

export function SoundToggle() {
  const { enabled, toggle } = useSelectionSound();
  const { lang } = useLanguage();
  const zh = lang === "zh";
  return (
    <button type="button" onClick={toggle} aria-pressed={enabled}
      aria-label={zh ? "界面音效" : "Interface sounds"}
      title={enabled ? (zh ? "关闭界面音效" : "Mute interface sounds") : (zh ? "开启界面音效" : "Enable interface sounds")}
      className="grid size-8 cursor-pointer place-items-center text-stone-400 transition-colors hover:text-[#f23838] focus-visible:outline-1 focus-visible:outline-[#f23838]">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z" />
        <path d={enabled ? "M16 9q2.5 3 0 6m3-9q5 6 0 12" : "m16 10 5 5m0-5-5 5"} />
      </svg>
    </button>
  );
}
