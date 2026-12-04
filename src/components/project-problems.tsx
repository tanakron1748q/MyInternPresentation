import type { ReactNode } from "react";
import styles from "./project-page.module.css";

type ProjectProblem = {
  id: string;
  title: string;
  heading: string;
  content: ReactNode;
};

export function ProjectProblems({ topics }: { topics: ProjectProblem[] }) {
  return (
    <section id="problems" className={styles.section} aria-labelledby="problems-title">
      <h2 id="problems-title">ปัญหาที่เจอระหว่างพัฒนา</h2>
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
