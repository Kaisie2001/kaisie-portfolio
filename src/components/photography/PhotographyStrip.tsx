import { PHOTOGRAPHY_COLLECTION } from "@/lib/photographyCatalog";
import styles from "./filmStrip.module.css";

const strips = [
  ["hk-1", "hk-4", "beijing-1", "hk-5", "shanghai-2"],
  ["qinhuangdao-8", "hk-3", "shanghai-1", "qinhuangdao-1", "taiwan-6"],
];

export function PhotographyStrip() {
  return (
    <div className={styles.stack} aria-hidden="true">
      {strips.map((frames) => (
        <div className={styles.strip} key={frames[0]}>
          {frames.map((id) => {
            const src = PHOTOGRAPHY_COLLECTION.find((entry) => entry.id === id)?.src;
            return src && (
              <span className={styles.frame} key={id}>
                <img src={src} alt="" loading="lazy" decoding="async" />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
