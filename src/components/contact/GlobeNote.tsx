import { Globe } from "./Globe";
import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./GlassMarble.module.css";

type Note = { text: string; id: string; position?: {lat: number; lng: number} | null };

export function GlobeNote({ zh }: { zh: boolean }) {
  const panel = useRef<HTMLDialogElement>(null);
  const preview = process.env.NODE_ENV === "development" && typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("preview") === "note";
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [notes, setNotes] = useState<Note[]>([]);
  const [available, setAvailable] = useState(preview);
  const [index, setIndex] = useState(0);
  const bubble = notes[index];
  const label = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (preview && panel.current?.closest("dialog[open]") && !panel.current.open) {
      panel.current.showModal();
      panel.current.querySelector("textarea")?.focus();
    }
    if (preview) return;
    const controller = new AbortController();
    fetch("/api/globe-notes", {signal: controller.signal})
      .then(res => res.ok ? res.json() : null)
      .then((items: Note[]) => {
        if (controller.signal.aborted || !Array.isArray(items)) return;
        setAvailable(true);
        setNotes(current =>
          [...current, ...items.filter(item => !current.some(n => n.id === item.id))].slice(0, 50)
        );
      })
      .catch(() => {});
    return () => controller.abort();
  }, [preview]);
  const title = zh ? "和我聊聊" : "Talk to me";

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim() || status === "sending") return;
    setStatus("sending");
    try {
      let note: Note = { text: message.trim(), id: String(Date.now()), position: {lat:31, lng:121} };
      if (!preview) {
        const result = await fetch("/api/globe-notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: note.text }),
          signal: AbortSignal.timeout(15000),
        });
        if (!result.ok) throw new Error();
        note = await result.json();
      }
      panel.current?.close();
      setNotes(current => [note, ...current].slice(0, 50));
      setIndex(0);
      setMessage("");
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Globe zh={zh} preview={preview} note={bubble} bubble={label} />
      {bubble && (
        <div ref={label} key={bubble.id} className={styles.noteBubble} data-located={!!bubble.position}
          onAnimationEnd={event => {
            if (event.target === event.currentTarget) {
              setIndex(i => i + 1);
            }
          }}>
          <div dir="auto">{bubble.text}</div>
        </div>
      )}
      <button
        hidden={!available}
        type="button"
        aria-haspopup="dialog"
        aria-label={title}
        onClick={() => {
          panel.current?.showModal();
          panel.current?.querySelector("textarea")?.focus();
        }}
        className="absolute left-[4%] top-[4%] grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/5 text-stone-200 transition hover:border-orange-200/60 hover:text-orange-200"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M21 11.5c0 4.6-4 8-9 8-1.2 0-2.4-.2-3.4-.6L4 21l1.1-4.5A7.3 7.3 0 0 1 3 11.5c0-4.5 4-8 9-8s9 3.5 9 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
          {[8,12,16].map(x => <circle key={x} cx={x} cy="11.5" r="1" fill="currentColor" />)}
        </svg>
      </button>
      <dialog
        ref={panel}
        aria-label={title}
        className={styles.composer}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[clamp(32px,5vw,44px)] font-normal tracking-tight leading-none">{title}</h3>
          <button type="button" aria-label={zh ? "关闭留言" : "Close note"} onClick={() => panel.current?.close()}
            className="grid size-11 cursor-pointer place-items-center text-xl text-stone-400 hover:text-white">×</button>
        </div>
          <form onSubmit={send} className="grid">
            <textarea
              required maxLength={280} rows={3} value={message} disabled={status === "sending"}
              onChange={e => setMessage(e.target.value)}
              aria-label={zh ? "留言" : "Message"}
              placeholder={zh ? "有什么想和我分享的吗？" : "Anything you’d like to share?"}
              className="resize-none border-0 bg-transparent text-base leading-7 caret-white outline-none placeholder:text-stone-400"
            />
            {status === "error" && <p role="alert" className="text-xs text-orange-200">
              {zh ? "未能保存，请稍后重试。" : "Couldn't save this note. Try again shortly."}
            </p>}
            <footer className="flex items-center">
              {preview && <small className="text-xs text-stone-400">{zh ? "仅预览动画，不保存" : "Preview · Not saved"}</small>}
              <button type="submit" disabled={!message.trim() || status === "sending"}
                aria-label={zh ? "发送留言" : "Send note"} aria-busy={status === "sending"}
                className={styles.send}>
                <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24"
                  stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" fill="none">
                  <path d="M21.5 2.5 2 10.2l8.4 3.4L14 22zM10.4 13.6 21.5 2.5" />
                </svg>
              </button>
            </footer>
          </form>
      </dialog>
    </>
  );
}
