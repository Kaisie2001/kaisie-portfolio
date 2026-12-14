"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { MissingField } from "../lib/types";

type VoiceAgentState = "idle" | "listening" | "parsing" | "clarifying";

type SpeechRecognitionEventLike = {
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
};

type SpeechRecognitionErrorEventLike = {
  error?: string;
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event?: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

type InputPanelProps = {
  loading: boolean;
  aiPromptText: string | null;
  missingFields: MissingField[];
  onResetDemo: () => void;
  onVoiceSubmit: (transcript: string, mergeWithPrevious: boolean) => void;
};

const DEMO_VOICE_SAMPLE = "今晚七点半想在铜锣湾找家安静咖啡馆坐一会，再吃点清淡晚饭。";

const EQ_BAR_DELAYS = ["0ms", "140ms", "280ms", "180ms", "60ms"];
const EQ_BAR_HEIGHTS = ["h-4", "h-7", "h-9", "h-6", "h-4"];

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function speakAiPrompt(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = 1.06;
    window.speechSynthesis.speak(utterance);
  } catch {
    /* ignore */
  }
}

function buildQuickReplies(missingFields: MissingField[]): string[] {
  const needsTime = missingFields.includes("startTime");
  const needsLocation = missingFields.includes("locationArea");
  if (needsTime && needsLocation) {
    return ["晚上六点半，在国贸附近", "下午五点，去三里屯", "今晚七点，在铜锣湾"];
  }
  if (needsTime) return ["晚上六点半出发", "下午三点半"];
  if (needsLocation) return ["在国贸附近", "在铜锣湾附近"];
  return [];
}

export function InputPanel({
  loading,
  aiPromptText,
  missingFields,
  onResetDemo,
  onVoiceSubmit,
}: InputPanelProps) {
  const [voicePhase, setVoicePhase] = useState<VoiceAgentState>("idle");
  const [liveTranscript, setLiveTranscript] = useState("");
  const [typedInput, setTypedInput] = useState("");
  const [micHint, setMicHint] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const streamTimerRef = useRef<number | null>(null);
  const silenceTimerRef = useRef<number | null>(null);
  const latestSpeechRef = useRef<string>("");
  const speechCommittedRef = useRef<boolean>(false);
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const userHasInteractedRef = useRef(false);
  const lastSpokenPromptRef = useRef<string | null>(null);
  const pressStartMsRef = useRef<number>(0);

  const isClarifying = Boolean(aiPromptText) && missingFields.length > 0;
  const effectivePhase: VoiceAgentState = loading
    ? "parsing"
    : voicePhase === "listening"
      ? "listening"
      : isClarifying
        ? "clarifying"
        : "idle";

  const quickReplies = useMemo(
    () => (isClarifying ? buildQuickReplies(missingFields) : []),
    [isClarifying, missingFields],
  );

  useEffect(() => {
    if (
      aiPromptText &&
      userHasInteractedRef.current &&
      aiPromptText !== lastSpokenPromptRef.current
    ) {
      lastSpokenPromptRef.current = aiPromptText;
      speakAiPrompt(aiPromptText);
    }
  }, [aiPromptText]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) {
        window.clearInterval(streamTimerRef.current);
      }
      if (silenceTimerRef.current !== null) {
        window.clearTimeout(silenceTimerRef.current);
      }
      try {
        recognitionRef.current?.stop();
      } catch {
        /* ignore */
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          /* ignore */
        }
      }
    };
  }, []);

  function clearStreamTimer() {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  }

  function clearSilenceTimer() {
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
  }

  function commitSpokenUtterance(text: string) {
    const cleaned = text.trim();
    if (!cleaned) {
      setVoicePhase("idle");
      setLiveTranscript("");
      return;
    }
    setMicHint(null);
    setLiveTranscript("");
    setVoicePhase("parsing");
    onVoiceSubmit(cleaned, isClarifying);
    window.setTimeout(() => {
      setVoicePhase("idle");
    }, 120);
  }

  function runSamplePreview(targetPhrase: string) {
    userHasInteractedRef.current = true;
    clearStreamTimer();
    setMicHint(null);
    setVoicePhase("listening");
    setLiveTranscript("");

    const chars = Array.from(targetPhrase);
    let idx = 0;
    streamTimerRef.current = window.setInterval(() => {
      idx += 1;
      setLiveTranscript(chars.slice(0, idx).join(""));
      if (idx >= chars.length) {
        clearStreamTimer();
        window.setTimeout(() => {
          commitSpokenUtterance(targetPhrase);
        }, 180);
      }
    }, 18);
  }

  function promptTextFallback(reason: string) {
    setVoicePhase("idle");
    setLiveTranscript("");
    setMicHint(reason);
    window.setTimeout(() => textInputRef.current?.focus(), 60);
  }

  function finalizeSpokenSession() {
    if (speechCommittedRef.current) return;
    speechCommittedRef.current = true;
    clearSilenceTimer();
    const captured = latestSpeechRef.current.trim();
    latestSpeechRef.current = "";
    try {
      recognitionRef.current?.stop();
    } catch {
      /* ignore */
    }
    recognitionRef.current = null;

    if (captured) {
      commitSpokenUtterance(captured);
    } else {
      promptTextFallback("约 3 秒未检测到说话声，可再点击说话或直接在下方输入");
    }
  }

  function armSilenceAutoStop(delayMs = 3000) {
    clearSilenceTimer();
    silenceTimerRef.current = window.setTimeout(() => {
      silenceTimerRef.current = null;
      finalizeSpokenSession();
    }, delayMs);
  }

  function startListening() {
    userHasInteractedRef.current = true;
    setMicHint(null);
    if (voicePhase === "listening") return;

    const SpeechCtor = getSpeechRecognitionCtor();
    if (!SpeechCtor) {
      promptTextFallback("当前浏览器暂不支持语音识别，请直接在下方输入你的安排");
      return;
    }

    try {
      const recognition = new SpeechCtor();
      recognitionRef.current = recognition;
      recognition.lang = "zh-CN";
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.continuous = true;

      latestSpeechRef.current = "";
      speechCommittedRef.current = false;
      let handledError = false;

      setVoicePhase("listening");
      setLiveTranscript("");
      // Wait up to 4s before first speech starts, then reset to 3s after every speech update
      armSilenceAutoStop(4000);

      recognition.onresult = (event) => {
        let merged = "";
        for (let i = 0; i < event.results.length; i += 1) {
          merged += event.results[i]?.[0]?.transcript ?? "";
        }
        const cleaned = merged.trim();
        latestSpeechRef.current = cleaned;
        setLiveTranscript(cleaned);
        if (cleaned) {
          armSilenceAutoStop(3000);
        }
      };

      recognition.onerror = (event) => {
        handledError = true;
        clearSilenceTimer();
        recognitionRef.current = null;
        if (speechCommittedRef.current) return;
        const captured = latestSpeechRef.current.trim();
        if (captured) {
          speechCommittedRef.current = true;
          latestSpeechRef.current = "";
          commitSpokenUtterance(captured);
          return;
        }
        const errCode = event?.error;
        if (errCode === "not-allowed" || errCode === "service-not-allowed") {
          promptTextFallback("未开启麦克风权限，请允许麦克风或直接在下方打字输入");
        } else if (errCode === "network") {
          promptTextFallback("浏览器在线语音识别网络受限，请直接在下方打字输入你的安排");
        } else {
          promptTextFallback("未识别到语音，可以再点一次麦克风或直接在下方输入");
        }
      };

      recognition.onend = () => {
        clearSilenceTimer();
        recognitionRef.current = null;
        if (handledError || speechCommittedRef.current) return;
        const captured = latestSpeechRef.current.trim();
        if (captured) {
          speechCommittedRef.current = true;
          latestSpeechRef.current = "";
          commitSpokenUtterance(captured);
        } else {
          setVoicePhase("idle");
        }
      };

      recognition.start();
    } catch {
      clearSilenceTimer();
      promptTextFallback("无法启动语音识别，请直接在下方输入你的安排");
    }
  }

  function stopListening() {
    clearStreamTimer();
    if (recognitionRef.current || latestSpeechRef.current.trim()) {
      finalizeSpokenSession();
      return;
    }
    clearSilenceTimer();
    setVoicePhase("idle");
  }

  function handlePointerDown() {
    if (loading) return;
    pressStartMsRef.current = Date.now();
    if (voicePhase === "listening") {
      stopListening();
      return;
    }
    startListening();
  }

  function handlePointerUp() {
    if (voicePhase !== "listening") return;
    const heldMs = Date.now() - pressStartMsRef.current;
    // Only stop immediately on release if held deliberately (>900ms) with captured speech;
    // otherwise stay in hands-free mode and auto-stop after 3s of silence.
    if (heldMs > 900 && latestSpeechRef.current.trim() && streamTimerRef.current === null) {
      stopListening();
    }
  }

  function handleTextSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    const cleaned = typedInput.trim();
    if (!cleaned) return;
    userHasInteractedRef.current = true;
    setMicHint(null);
    setTypedInput("");
    onVoiceSubmit(cleaned, isClarifying);
  }

  function handleResetAll() {
    clearStreamTimer();
    clearSilenceTimer();
    speechCommittedRef.current = true;
    latestSpeechRef.current = "";
    try {
      recognitionRef.current?.stop();
    } catch {
      /* ignore */
    }
    recognitionRef.current = null;
    setVoicePhase("idle");
    setLiveTranscript("");
    setTypedInput("");
    setMicHint(null);
    lastSpokenPromptRef.current = null;
    onResetDemo();
  }

  const isListening = effectivePhase === "listening" || effectivePhase === "parsing";

  return (
    <section
      data-testid="home-input-sheet"
      className="relative flex h-full w-full flex-col justify-between bg-[#fafaf8] px-5 pb-4 pt-4 text-[#1c1d20]"
    >
      {/* Minimal Agent Identity Header */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-black/[0.06] pb-3">
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#e2b400]"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-black/55">
            LOCAL-LIFE ROUTE AGENT
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!isClarifying && !isListening && !loading ? (
            <button
              type="button"
              data-testid="voice-sample-button"
              onClick={() => runSamplePreview(DEMO_VOICE_SAMPLE)}
              className="shrink-0 rounded-full border border-black/10 bg-white px-2.5 py-1 text-[10px] font-medium text-black/55 transition hover:border-black/25 hover:text-black"
            >
              示例试说
            </button>
          ) : null}
          {isClarifying || isListening ? (
            <button
              type="button"
              data-testid="voice-reset-button"
              onClick={handleResetAll}
              className="shrink-0 rounded-full border border-black/10 bg-white px-2.5 py-1 text-[11px] font-medium text-black/60 transition hover:border-black/25 hover:text-black"
            >
              重置
            </button>
          ) : null}
        </div>
      </header>

      {/* Original Spatial Acoustic Voice Core */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <svg
            viewBox="0 0 180 180"
            className="agent-orbit-ring pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="90"
              cy="90"
              r="76"
              fill="none"
              stroke="rgba(28,29,32,0.12)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="90"
              cy="90"
              r="62"
              fill="none"
              stroke={isListening ? "rgba(226,180,0,0.65)" : "rgba(28,29,32,0.18)"}
              strokeWidth="1.2"
            />
            <circle cx="90" cy="14" r="3.5" fill="#ffd100" />
            <circle cx="156" cy="126" r="2.5" fill="#1c1d20" opacity="0.45" />
            <circle cx="28" cy="122" r="2.5" fill="#1c1d20" opacity="0.25" />
          </svg>

          {isListening ? (
            <span
              className="agent-radar-ripple pointer-events-none absolute h-28 w-28 rounded-full border-2 border-[#ffd100]"
              aria-hidden="true"
            />
          ) : null}

          <button
            type="button"
            data-testid="voice-input-button"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            disabled={loading}
            aria-label={isListening ? "正在听你说，点击结束" : "Press and speak"}
            className={`relative z-10 flex h-24 w-24 items-center justify-center gap-1.5 rounded-full transition-transform duration-200 focus:outline-none active:scale-95 disabled:opacity-75 ${
              isListening
                ? "scale-105 bg-[#1c1d20] shadow-[0_14px_34px_rgba(28,29,32,0.28)] ring-2 ring-[#ffd100]"
                : effectivePhase === "clarifying"
                  ? "bg-[#1c1d20] shadow-[0_12px_28px_rgba(28,29,32,0.2)] ring-2 ring-[#ffd100]/75"
                  : "bg-[#1c1d20] shadow-[0_14px_32px_rgba(28,29,32,0.18)]"
            }`}
          >
            {EQ_BAR_HEIGHTS.map((heightClass, index) => (
              <span
                key={index}
                style={{ animationDelay: EQ_BAR_DELAYS[index] }}
                className={`agent-eq-bar w-1.5 rounded-full bg-[#ffd100] ${heightClass} ${
                  isListening ? "agent-eq-bar--active" : ""
                }`}
              />
            ))}
          </button>
        </div>

        {/* Status / Follow-up Caption */}
        <div className="mt-3 min-h-[3rem] px-2 text-center">
          {loading ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/60">
              GLM-4 正在理解并检索实景地点…
            </p>
          ) : liveTranscript ? (
            <p
              data-testid="voice-live-transcript"
              className="mx-auto max-w-[290px] text-[13px] font-medium leading-relaxed text-[#1c1d20]"
            >
              {liveTranscript}
            </p>
          ) : isClarifying && aiPromptText ? (
            <p
              data-testid="voice-ai-prompt"
              className="mx-auto max-w-[280px] text-[13px] font-medium leading-relaxed text-[#1c1d20]"
            >
              {aiPromptText}
            </p>
          ) : micHint ? (
            <p
              data-testid="voice-mic-hint"
              className="mx-auto max-w-[290px] text-[12px] leading-relaxed text-amber-700"
            >
              {micHint}
            </p>
          ) : (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/45">
              {isListening ? "Listening… 停顿约 3 秒自动识别" : "Press & Speak · 点击说话"}
            </p>
          )}
        </div>

        {/* Contextual Follow-up Chips when AI asks missing slot */}
        {isClarifying && !liveTranscript && quickReplies.length ? (
          <div className="mt-1.5 flex flex-wrap justify-center gap-1.5">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                data-testid="voice-followup-chip"
                disabled={isListening || loading}
                onClick={() => runSamplePreview(reply)}
                className="rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-medium text-black/75 shadow-sm transition hover:border-[#ffd100] hover:bg-[#fffbea]"
              >
                {reply}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Free-form direct input bar so users can always enter ANY real routine without mic blockers */}
      <form
        onSubmit={handleTextSubmit}
        className="mt-2 flex shrink-0 items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 shadow-sm focus-within:border-[#ffd100]"
      >
        <input
          ref={textInputRef}
          type="text"
          data-testid="free-routine-input"
          value={typedInput}
          disabled={loading}
          onChange={(e) => setTypedInput(e.target.value)}
          placeholder={
            isClarifying
              ? "补充回答时间或地点，如：晚上7点铜锣湾"
              : "或直接输入你的安排，如：今晚7点半铜锣湾安静咖啡+晚饭"
          }
          className="min-w-0 flex-1 bg-transparent text-[12px] text-[#1c1d20] placeholder:text-black/38 focus:outline-none"
        />
        <button
          type="submit"
          data-testid="free-routine-submit"
          disabled={loading || !typedInput.trim()}
          className="shrink-0 rounded-full bg-[#1c1d20] px-3 py-1 text-[11px] font-semibold text-[#ffd100] transition hover:bg-black disabled:opacity-30"
        >
          {loading ? "规划中" : "发送"}
        </button>
      </form>
    </section>
  );
}
