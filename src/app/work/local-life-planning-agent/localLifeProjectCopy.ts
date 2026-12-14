import type { Lang } from "@/lib/portfolioCopy";

export const LOCAL_LIFE_PROJECT_TITLE: Record<Lang, string> = {
  en: "Meituan Local-life Planning Agent",
  zh: "美团本地生活规划 Agent",
};

export const LOCAL_LIFE_PROJECT_SUBTITLE: Record<Lang, string> = {
  en: "A voice-first local-life planning AI: press and speak your plan, answer a quick voice follow-up only if time or area is missing, and get an executable multi-stop route.",
  zh: "打开即可语音对话的本地生活规划 AI：按住说话直接描述需求，若缺时间或地点则由 AI 语音反问补齐，随即自动规划完整行程。",
};

export const LOCAL_LIFE_PROJECT_META = {
  title: "Meituan Local-life Planning Agent",
  description:
    "Meituan-inspired hackathon prototype: turn one sentence into a Saturday route—photogenic spots, dinner, fallbacks, and simulated booking.",
} as const;

export const LOCAL_LIFE_PROJECT_EYEBROW: Record<Lang, string> = {
  en: "Hackathon prototype · Meituan local-life",
  zh: "黑客松原型 · 美团本地生活",
};

export const LOCAL_LIFE_EXAMPLE_GOAL: Record<Lang, string> = {
  en: "Plan a Saturday afternoon with friends: photogenic, not too expensive, dinner included.",
  zh: "周六下午和朋友出门，想拍照、别太贵，还要吃晚饭。",
};
