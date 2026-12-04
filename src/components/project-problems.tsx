import type { ReactNode } from "react";
import styles from "./project-page.module.css";

type ProjectProblem = {
  id: string;
  title: string;
  heading: string;
  content: ReactNode;
};

export function ProjectProblems({
  topics,
  id = "problems",
  headingLevel = 2,
}: {
  topics: ProjectProblem[];
  id?: string;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const titleId = `${id}-title`;

  return (
    <section id={id} className={styles.section} aria-labelledby={titleId}>
      <Heading id={titleId} className={styles.sectionTitle}>ปัญหาที่เจอระหว่างพัฒนา</Heading>
      <p className={styles.sectionIntro}>กดที่หัวข้อเพื่อเปิดหรือพับรายละเอียดของแต่ละปัญหา</p>
      <ul className={styles.problemList} role="list">
        {topics.map(({ id, title, heading, content }) => (
          <li key={id}>
            <details>
              <summary className={styles.problemSummary}>
                <strong>{title}</strong>
                <span className={styles.problemHeading}>{heading}</span>
                <span className={styles.problemChevron} aria-hidden="true" />
              </summary>
              <div className={styles.problemContent}>{content}</div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
