export const playground = {
  href: "/playground",
  en: "Playground",
  zh: "创作游乐场",
};

export const sesame = {
  href: "/work/little-sesame",
  en: "I vibe-coded a Christmas short",
  zh: "vibe了一个圣诞小短片",
};

export type AnimationWork = {
  href: string;
  en: string;
  zh: string;
  year: number;
  duration: string;
  description: { zh: string; en: string };
  poster: string;
  cover: string;
  preview: string;
  stills?: string[];
};

// Newest first. This order drives both the Playground stack and the full Animation list.
export const animations: AnimationWork[] = [
  {
    ...sesame,
    year: 2026,
    duration: "01:05",
    description: {
      zh: "我把早餐剥下来的蛋壳变成一场圣诞雪。雪滚成了一颗汤圆，壳一裂，黑芝麻馅长腿跑了。",
      en: "I turned the eggshells from my breakfast into Christmas snow. A snowball cracks open like a tangyuan, and the sesame filling makes a run for it.",
    },
    poster: "/sesame/poster.webp",
    cover: "/sesame/cover.webp",
    preview: "/sesame/winding.webp",
    stills: ["/sesame/winding.webp", "/sesame/snowfall.webp", "/sesame/crack.webp"],
  },
];

export function posterStack(works: AnimationWork[]) {
  const posters = works.map(work => work.poster);
  const stills = works.flatMap(work => work.stills ?? []);
  return [...new Set([...posters, ...stills])].slice(0, 4);
}
