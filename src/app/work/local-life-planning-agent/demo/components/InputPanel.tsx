"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { MissingField } from "../lib/types";

type VoiceAgentState = "idle" | "listening" | "parsing" | "clarifying";

type SpeechRecognitionEventLike = {
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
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

const DEMO_VOICE_INCOMPLETE =
  "我想找个安静的地方坐坐，晚上和朋友吃饭，别排太久。";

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

function getContextualVoiceFallback(missingFields: MissingField[]): string {
  const needsTime = missingFields.includes("startTime");
  const needsLocation = missingFields.includes("locationArea");
  if (needsTime && needsLocation) return "晚上六点半，在国贸附近";
  if (needsTime) return "晚上六点半出发";
  if (needsLocation) return "在国贸附近";
  return DEMO_VOICE_INCOMPLETE;
}

function buildQuickReplies(missingFields: MissingField[]): string[] {
  const needsTime = missingFields.includes("startTime");
  const needsLocation = missingFields.includes("locationArea");
  if (needsTime && needsLocation) {
    return ["晚上六点半，在国贸附近", "下午五点，去三里屯"];
  }
  if (needsTime) return ["晚上六点半出发", "下午三点半"];
  if (needsLocation) return ["在国贸附近", "去三里屯"];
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

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const streamTimerRef = useRef<number | null>(null);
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

  function commitSpokenUtterance(text: string) {
    const cleaned = text.trim();
    if (!cleaned) {
      setVoicePhase("idle");
      setLiveTranscript("");
      return;
    }
    setLiveTranscript("");
    setVoicePhase("parsing");
    onVoiceSubmit(cleaned, isClarifying);
    window.setTimeout(() => {
      setVoicePhase("idle");
    }, 120);
  }

  function runSimulatedVoiceStream(targetPhrase: string) {
    userHasInteractedRef.current = true;
    clearStreamTimer();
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
        }, 200);
      }
    }, 22);
  }

  function startListening() {
    userHasInteractedRef.current = true;
    if (voicePhase === "listening") return;

    const fallbackPhrase = isClarifying
      ? getContextualVoiceFallback(missingFields)
      : DEMO_VOICE_INCOMPLETE;

    const SpeechCtor = getSpeechRecognitionCtor();
    if (!SpeechCtor) {
      runSimulatedVoiceStream(fallbackPhrase);
      return;
    }

    try {
      const recognition = new SpeechCtor();
      recognitionRef.current = recognition;
      recognition.lang = "zh-CN";
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      let finalCaptured = "";
      let handledError = false;

      setVoicePhase("listening");
      setLiveTranscript("");

      recognition.onresult = (event) => {
        let merged = "";
        for (let i = 0; i < event.results.length; i += 1) {
          merged += event.results[i]?.[0]?.transcript ?? "";
        }
        finalCaptured = merged.trim();
        setLiveTranscript(finalCaptured);
      };

      recognition.onerror = () => {
        handledError = true;
        recognitionRef.current = null;
        if (!finalCaptured) {
          runSimulatedVoiceStream(fallbackPhrase);
        }
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        if (handledError) return;
        if (finalCaptured) {
          commitSpokenUtterance(finalCaptured);
        } else {
          runSimulatedVoiceStream(fallbackPhrase);
        }
      };

      recognition.start();
    } catch {
      runSimulatedVoiceStream(fallbackPhrase);
    }
  }

  function stopListening() {
    try {
      recognitionRef.current?.stop();
    } catch {
      /* ignore */
    }
    clearStreamTimer();
    if (liveTranscript.trim()) {
      commitSpokenUtterance(liveTranscript);
    } else {
      setVoicePhase("idle");
    }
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
    // Hold-to-speak (>400ms): releasing stops and submits; quick tap (<400ms): keep listening / stream
    if (heldMs > 400 && streamTimerRef.current === null) {
      stopListening();
    }
  }

  function handleResetAll() {
    clearStreamTimer();
    try {
      recognitionRef.current?.stop();
    } catch {
      /* ignore */
    }
    setVoicePhase("idle");
    setLiveTranscript("");
    lastSpokenPromptRef.current = null;
    onResetDemo();
  }

  const isListening = effectivePhase === "listening" || effectivePhase === "parsing";

  return (
    <section
      data-testid="home-input-sheet"
      className="relative flex h-full w-full flex-col justify-between bg-[#fafaf8] px-5 pb-6 pt-4 text-[#1c1d20]"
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
      </header>

      {/* Original Spatial Acoustic Voice Core (Non-ChatGPT Geometric Orbital Avatar) */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <div className="relative flex h-44 w-44 items-center justify-center">
          {/* Outer orbital ring with route waypoint dots */}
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

          {/* Core dark medallion with live amber equalizer bars */}
          <button
            type="button"
            data-testid="voice-input-button"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            disabled={loading}
            aria-label={isListening ? "正在听你说" : "Press and speak"}
            className={`relative z-10 flex h-28 w-28 items-center justify-center gap-1.5 rounded-full transition-transform duration-200 focus:outline-none active:scale-95 disabled:opacity-75 ${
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
        <div className="mt-4 min-h-[3.25rem] px-2 text-center">
          {liveTranscript ? (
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
          ) : (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/45">
              {isListening ? "Listening…" : "Press & Speak"}
            </p>
          )}
        </div>

        {/* Contextual Spoken Follow-up Chips (only when AI asks missing slot) */}
        {isClarifying && !liveTranscript && quickReplies.length ? (
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                data-testid="voice-followup-chip"
                disabled={isListening || loading}
                onClick={() => runSimulatedVoiceStream(reply)}
                className="rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-medium text-black/75 shadow-sm transition hover:border-[#ffd100] hover:bg-[#fffbea]"
              >
                {reply}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
