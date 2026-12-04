import type { Metadata } from "next";
import Link from "next/link";
import { ProjectProblems } from "@/components/project-problems";
import page from "@/components/project-page.module.css";
import { gobblet } from "./content";
import styles from "./gobblet.module.css";

export const metadata: Metadata = {
  title: gobblet.title,
  description: gobblet.context,
};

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

export default function GobbletCaseStudy() {
  return (
    <main className={page.page}>
      <div className={page.container}>
        <section className={page.hero} aria-labelledby="project-title">
          <div>
            <p className={page.eyebrow}>บันทึกการฝึกงาน</p>
            <h1 id="project-title">{gobblet.title}</h1>
            <p className={page.subtitle}>{gobblet.subtitle}</p>
            <p className={page.intro}>{gobblet.context}</p>
            <a className={page.heroLink} href="#gameplay">
              ดูวิธีเล่นและงานที่ผมรับผิดชอบ <span aria-hidden="true">↓</span>
            </a>
          </div>
          <BoardPreview />
        </section>

        <section id="gameplay" className={page.section} aria-labelledby="gameplay-title">
          <h2 id="gameplay-title">เกมนี้เล่นอย่างไร?</h2>
          <ol className={page.flow} role="list">
            {gobblet.rules.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <div className={page.example}>
            <h3>งานที่ผมรับผิดชอบ</h3>
            <p>{gobblet.role}</p>
          </div>
        </section>

        <ProjectProblems topics={gobblet.topics.map((topic) => ({
          id: topic.id,
          title: topic.title,
          heading: topic.heading,
          content: (
            <div className={styles.writeup}>
              <section>
                <h3>ปัญหา</h3>
                <p>{topic.problem}</p>
              </section>
              <section>
                <h3>วิธีที่ผมใช้</h3>
                <p>{topic.approach}</p>
              </section>
              <section>
                <h3>ผลลัพธ์</h3>
                <p>{topic.outcome}</p>
              </section>
            </div>
          ),
        }))} />

        <footer className={page.footer}>
          <span>บันทึกการฝึกงาน · {gobblet.title}</span>
          <Link href="/#next-project"><span aria-hidden="true">←</span> กลับไปที่ CODESMASH</Link>
        </footer>
      </div>
    </main>
  );
}
