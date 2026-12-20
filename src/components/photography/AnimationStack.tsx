import Image from "next/image";
import { animations, posterStack } from "@/lib/playground";
import styles from "./animationStack.module.css";

const sheets = posterStack(animations);

export function AnimationStack() {
  return (
    <div className={styles.stack} aria-hidden="true">
      {sheets.map(src => (
        <span key={src} className={styles.sheet}>
          <Image unoptimized src={src} alt="" width={400} height={500} />
        </span>
      ))}
    </div>
  );
}
