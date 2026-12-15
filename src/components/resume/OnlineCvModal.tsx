"use client";

import { useEffect, useRef, useState } from "react";

interface OnlineCvModalProps {
  open: boolean;
  onClose: () => void;
  lang: "en" | "zh";
}

/**
 * View-only CV sheet rendered onto an HTML5 Canvas without a downloadable PDF,
 * right-click context menu, drag-save, text selection, or print shortcut support.
 */
export function OnlineCvModal({ open, onClose, lang }: OnlineCvModalProps) {
  const zh = lang === "zh";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      const mod = event.metaKey || event.ctrlKey;
      if (mod && ["s", "p", "u", "c"].includes(event.key.toLowerCase())) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    setLoaded(false);
    setFailed(false);

    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (cancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setFailed(true);
        return;
      }
      ctx.drawImage(img, 0, 0);
      setLoaded(true);
    };
    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    img.src = "/images/cv-preview-sheet.webp";

    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      data-cv-protected="true"
      role="dialog"
      aria-modal="true"
      aria-label={zh ? "在线简历预览" : "Online CV Preview"}
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      className="fixed inset-0 z-[200] flex flex-col bg-black/85 p-3 backdrop-blur-md select-none sm:p-6"
    >
      <style>{`@media print { [data-cv-protected="true"] { display: none !important; } }`}</style>

      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3 rounded-t-xl border border-b-0 border-white/15 bg-[#121312] px-4 py-3 text-[#f5f3ef] sm:px-6"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-display text-base tracking-tight sm:text-lg">
            {zh ? "在线简历预览" : "Curriculum Vitae"}
          </span>
          <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-stone-300">
            {zh ? "仅限在线阅览 · 禁止下载" : "View Only · No Download"}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={zh ? "关闭简历预览" : "Close CV preview"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-sm text-stone-300 transition hover:border-[#f23838] hover:text-white"
        >
          ✕
        </button>
      </div>

      {/* Scrollable Canvas Viewport */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto min-h-0 w-full max-w-4xl flex-1 overflow-y-auto rounded-b-xl border border-white/15 bg-[#1a1b1a] p-3 sm:p-6"
      >
        <div className="relative mx-auto w-full max-w-[760px] overflow-hidden rounded-lg bg-white shadow-2xl">
          {!loaded && !failed ? (
            <div className="flex aspect-[2000/2831] items-center justify-center bg-stone-100 font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
              {zh ? "正在载入清晰预览…" : "Loading preview…"}
            </div>
          ) : null}

          {failed ? (
            <div className="flex aspect-[2000/2831] items-center justify-center bg-stone-100 p-6 text-center text-sm text-stone-600">
              {zh
                ? "预览加载失败，请通过下方邮箱或联系表单索取简历。"
                : "Could not render preview. Please reach out via email or the contact form."}
            </div>
          ) : null}

          <canvas
            ref={canvasRef}
            aria-label={zh ? "Cassy Wu 在线简历画布" : "Cassy Wu Online CV"}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            className={`block h-auto w-full pointer-events-none select-none ${
              loaded ? "opacity-100" : "hidden"
            }`}
          />

          {/* Transparent shield preventing direct canvas right-click / drag extraction */}
          {loaded ? (
            <div
              aria-hidden="true"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              className="absolute inset-0 z-10 cursor-default select-none bg-transparent"
            />
          ) : null}
        </div>

        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
          {zh
            ? "仅限招聘评估在线浏览 · 已禁用保存、复制与打印"
            : "Online preview for recruitment review · Saving, copying & printing disabled"}
        </p>
      </div>
    </div>
  );
}
