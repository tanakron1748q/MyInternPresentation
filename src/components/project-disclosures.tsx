import type { ReactNode } from "react";
import styles from "./project-page.module.css";

export type ProjectDisclosure = {
  id: string;
  title: string;
  heading?: string;
  content: ReactNode;
};

export function ProjectDisclosures({
  items,
  ordered = false,
}: {
  items: ProjectDisclosure[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";

  return (
    <List className={styles.problemList} role="list">
      {items.map(({ id, title, heading, content }) => (
        <li key={id}>
          <details>
            <summary className={heading
              ? `${styles.problemSummary} ${styles.summaryWithHeading}`
              : styles.problemSummary}>
              <strong>{title}</strong>
              {heading && <span className={styles.problemHeading}>{heading}</span>}
              <span className={styles.problemChevron} aria-hidden="true" />
            </summary>
            <div className={styles.problemBody}>
              <div className={styles.problemContent}>{content}</div>
            </div>
          </details>
        </li>
      ))}
    </List>
  );
}
