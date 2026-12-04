import { ProjectDisclosures, type ProjectDisclosure } from "./project-disclosures";
import styles from "./project-page.module.css";

export function ProjectProblems({
  topics,
  id = "problems",
  headingLevel = 2,
}: {
  topics: ProjectDisclosure[];
  id?: string;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const titleId = `${id}-title`;

  return (
    <section id={id} className={styles.section} aria-labelledby={titleId}>
      <Heading id={titleId} className={styles.sectionTitle}>ปัญหาที่เจอระหว่างพัฒนา</Heading>
      <p className={styles.sectionIntro}>กดที่หัวข้อเพื่อเปิดหรือพับรายละเอียดของแต่ละปัญหา</p>
      <ProjectDisclosures items={topics} />
    </section>
  );
}
