"use client";

import { use, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { PROJECT_CATEGORIES } from "@/lib/projectsCatalog";
import { WorkGallerySection } from "@/components/gallery/WorkGallerySection";
import { restoreGalleryScroll } from "@/components/gallery/GalleryNavigation";

export default function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = use(searchParams);
  const { lang } = useLanguage();
  const router = useRouter();
  const selected = PROJECT_CATEGORIES.find((cat) => cat.id === category)?.id ?? "all";
  const title = lang === "zh" ? "项目" : "Projects";
  const scroller = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (scroller.current) restoreGalleryScroll(scroller.current);
  }, []);

  if (category === "motion") redirect("/playground?view=animation");

  return (
    <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]">
      <header className="mx-auto max-w-[1160px] px-[clamp(18px,4.5vw,56px)] pt-10">
        <Link href="/#gallery" className="text-sm text-stone-400 hover:text-white">
          ← {lang === "zh" ? "返回作品集" : "Back to Portfolio"}
        </Link>
        <h1 className="font-display mt-4 text-5xl">{title}</h1>
      </header>
      <WorkGallerySection
        embedded
        heading={title}
        lang={lang}
        filter={{
          value: selected,
          select: (id) => router.replace(id === "all" ? "/projects" : `/projects?category=${id}`, { scroll: false }),
        }}
      />
    </div>
  );
}
