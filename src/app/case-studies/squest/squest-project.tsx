import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import { ProjectTechStack } from "@/components/project-tech-stack";
import page from "@/components/project-page.module.css";
import { squest } from "./content";
import styles from "./squest.module.css";

const exampleChoices = [
  { letter: "A", answer: "พุธ", percent: 16 },
  { letter: "B", answer: "ศุกร์", percent: 41, hasPlayer: true },
  { letter: "C", answer: "โลก", percent: 29 },
  { letter: "D", answer: "อังคาร", percent: 14 },
];

function QuizPreview() {
  return (
    <figure className={page.heroFigure}>
      <div className={styles.preview}>
        <div className={styles.round}>
          <span className={styles.question}>ดาวเคราะห์ดวงใดอยู่ใกล้ดวงอาทิตย์ที่สุด?</span>
          <span className={styles.timer}>08 วิ</span>
        </div>
        <ul className={styles.platforms} role="list">
          {exampleChoices.map(({ letter, answer, percent, hasPlayer }) => (
            <li key={letter}>
              {hasPlayer && <span className={styles.player} aria-hidden="true" />}
              <span className={styles.letter}>{letter}</span>
              <span>{answer}</span>
              <strong>{percent}%</strong>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>ภาพจำลองตัวละครบนแพลตฟอร์ม B พร้อมตัวจับเวลาและสถิติหลอก ตัวอย่างนี้ตอบ A แม้ B จะแสดงเปอร์เซ็นต์สูงสุด</figcaption>
    </figure>
  );
}

export function SquestProject() {
  return (
    <article id="squest" className={page.project} aria-labelledby="squest-title">
      <div className={page.hero} data-project-intro>
        <div>
          <h2 id="squest-title" className={page.heroTitle}>{squest.title}</h2>
          <p className={page.subtitle}>{squest.subtitle}</p>
          <div className={`${page.intro} ${styles.story}`}>
            <p>{squest.context}</p>
            <p>{squest.role}</p>
          </div>
          <a className={page.heroLink} href="#squest-gameplay">
            ดูวิธีเล่น <span aria-hidden="true">↓</span>
          </a>
        </div>
        <QuizPreview />
      </div>

      <section id="squest-gameplay" className={page.section} aria-labelledby="squest-gameplay-title">
        <h3 id="squest-gameplay-title" className={page.sectionTitle}>เกมนี้เล่นอย่างไร?</h3>
        <ol className={page.flow} role="list">
          {squest.rules.map(({ title, description }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="squest-development" className={page.section} aria-labelledby="squest-development-title">
        <h3 id="squest-development-title" className={page.sectionTitle}>ขั้นตอนการพัฒนา Squest Game</h3>
        <ProjectDisclosures ordered items={squest.developmentSteps.map(({ id, title, description }) => ({
          id,
          title,
          content: <p className={page.developmentDescription}>{description}</p>,
        }))} />
      </section>

      <ProjectProblems id="squest-problems" headingLevel={3} topics={squest.topics.map(({ id, title, heading, problem, approach, outcome }) => ({
        id,
        title,
        heading,
        content: (
          <div className={page.problemWriteup}>
            <section>
              <h4>ปัญหา</h4>
              <p>{problem}</p>
            </section>
            <section>
              <h4>วิธีที่ผมใช้</h4>
              <p>{approach}</p>
            </section>
            <section>
              <h4>ผลลัพธ์</h4>
              <p>{outcome}</p>
            </section>
          </div>
        ),
      }))} />

      <ProjectTechStack id="squest-tech-stack" groups={squest.technologies} headingLevel={3} />
    </article>
  );
}
