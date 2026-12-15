import Link from "next/link";
import { PROJECT_CATEGORIES, type Lang } from "@/lib/projectsCatalog";
import styles from "./ProjectLenses.module.css";

const details = {
  product: "/images/projects/robotaxi-cover.jpg",
  research: "/images/projects/senior-canteen-distribution.png",
  design: "/images/projects/grad-birdseye.jpg",
};

export function ProjectLenses({ lang }: { lang: Lang }) {
  return (
    <section id="gallery" className="mx-auto max-w-[1160px] px-[clamp(18px,4.5vw,56px)] py-10 text-[#f5f3ef]">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl sm:text-4xl">{lang === "zh" ? "项目" : "Projects"}</h2>
        <Link href="/projects" className="py-3 text-sm hover:text-amber-400">
          {lang === "zh" ? "全部项目" : "View all projects"} →
        </Link>
      </div>
      <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-8">
        {PROJECT_CATEGORIES.map(({ id, tabLabel }) => (
          <Link key={id} href={`/projects?category=${id}`} className={styles.track}>
            <span className={styles.lens}>
              <img src={details[id]} loading="lazy" alt="" />
            </span>
            {tabLabel[lang]}
          </Link>
        ))}
      </div>
    </section>
  );
}
