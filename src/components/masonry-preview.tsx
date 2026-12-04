import Image from "next/image";
import styles from "./masonry-preview.module.css";

export function MasonryPreview({ priority = false }: { priority?: boolean }) {
  return (
    <div className={styles.window}>
      <div className={styles.bar} aria-hidden="true">
        <span /><span /><span />
      </div>
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/codesmash/masonry.jpg`}
        alt="การ์ดภาพสถาปัตยกรรมขนาดต่างกัน เรียงชิดกันเป็นกลุ่ม"
        width={1080}
        height={491}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        unoptimized
      />
    </div>
  );
}
