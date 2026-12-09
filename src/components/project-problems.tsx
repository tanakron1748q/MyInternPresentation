import { ProjectDisclosures, type ProjectDisclosure } from "./project-disclosures";
import { projectClasses } from "./project-classes";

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
    <section id={id} className={projectClasses.section} aria-labelledby={titleId}>
      <Heading id={titleId} className={projectClasses.sectionTitle}>ปัญหาที่เจอระหว่างพัฒนา</Heading>
      <p className={projectClasses.sectionIntro}>กดที่หัวข้อเพื่อเปิดหรือพับรายละเอียดของแต่ละปัญหา</p>
      <ProjectDisclosures items={topics} />
    </section>
  );
}
