import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import page from "@/components/project-page.module.css";
import { gobblet } from "./content";
import styles from "./gobblet.module.css";

const boards: { size: 3 | 5; pieces: Partial<Record<number, "light" | "dark" | "stack">> }[] = [
  { size: 3, pieces: { 0: "light", 2: "dark", 4: "stack", 6: "dark", 8: "light" } },
  { size: 5, pieces: { 2: "light", 6: "dark", 8: "light", 12: "stack", 16: "light", 18: "dark", 22: "dark" } },
];

function BoardPreview() {
  return (
    <figure className={page.heroFigure}>
      <div className={styles.preview} aria-hidden="true">
        {boards.map(({ size, pieces }) => (
          <div className={styles.boardDemo} key={size}>
            <span className={styles.boardLabel}>{size} × {size}</span>
            <div className={`${styles.board} ${size === 5 ? styles.largeBoard : ""}`}>
              {Array.from({ length: size * size }, (_, index) => {
                const piece = pieces[index];
                return (
                  <span className={styles.cell} key={index}>
                    {piece && <span className={`${styles.piece} ${styles[piece]}`} />}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <figcaption>แผนภาพกระดาน 3 × 3 และ 5 × 5 พร้อมตัวอย่างหมากต่างขนาดที่ครอบกันได้</figcaption>
    </figure>
  );
}

export function GobbletProject() {
  return (
    <article id="gobblet" className={styles.project} aria-labelledby="gobblet-title">
      <div className={page.hero}>
        <div>
          <p className={page.eyebrow}>โปรเจกต์ถัดไป</p>
          <h2 id="gobblet-title" className={page.heroTitle}>{gobblet.title}</h2>
          <p className={page.subtitle}>{gobblet.subtitle}</p>
          <div className={`${page.intro} ${styles.story}`}>
            <p>{gobblet.context}</p>
            <p>{gobblet.development}</p>
          </div>
          <a className={page.heroLink} href="#gobblet-gameplay">
            ดูวิธีเล่นและงานที่ผมรับผิดชอบ <span aria-hidden="true">↓</span>
          </a>
        </div>
        <BoardPreview />
      </div>

      <section id="gobblet-gameplay" className={page.section} aria-labelledby="gobblet-gameplay-title">
        <h3 id="gobblet-gameplay-title" className={page.sectionTitle}>เกมนี้เล่นอย่างไร?</h3>
        <ol className={page.flow} role="list">
          {gobblet.rules.map(({ title, description }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <div className={page.example}>
          <h4>งานที่ผมรับผิดชอบ</h4>
          <p>{gobblet.role}</p>
        </div>
      </section>

      <section id="gobblet-development" className={page.section} aria-labelledby="gobblet-development-title">
        <h3 id="gobblet-development-title" className={page.sectionTitle}>ขั้นตอนการพัฒนา Gobblet</h3>
        <ProjectDisclosures ordered items={gobblet.developmentSteps.map(({ title, description }) => ({
          id: title,
          title,
          content: <p className={styles.developmentDescription}>{description}</p>,
        }))} />
      </section>

      <ProjectProblems id="gobblet-problems" headingLevel={3} topics={gobblet.topics.map((topic) => ({
        id: topic.id,
        title: topic.title,
        heading: topic.heading,
        content: (
          <div className={styles.writeup}>
            <section>
              <h4>ปัญหา</h4>
              <p>{topic.problem}</p>
            </section>
            <section>
              <h4>วิธีที่ผมใช้</h4>
              <p>{topic.approach}</p>
            </section>
            <section>
              <h4>ผลลัพธ์</h4>
              <p>{topic.outcome}</p>
            </section>
          </div>
        ),
      }))} />

      <section id="gobblet-tech-stack" className={page.section} aria-labelledby="gobblet-tech-stack-title">
        <h3 id="gobblet-tech-stack-title" className={page.sectionTitle}>Tech Stack และเครื่องมือที่ใช้</h3>
        <div className={page.cmsDetails}>
          {gobblet.technologies.map(({ title, items }) => (
            <div key={title}>
              <h4>{title}</h4>
              <ul className={styles.technologyIcons} role="list">
                {items.map(({ name, icon }) => (
                  <li key={name}>
                    <span className={styles.technologyMark}>
                      <Image
                        src={`/case-studies/gobblet-icons/${icon}.png`}
                        alt=""
                        width={30}
                        height={30}
                        unoptimized
                      />
                    </span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
