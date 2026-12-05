import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import { ProjectTechStack } from "@/components/project-tech-stack";
import { projectClasses } from "@/components/project-classes";
import { gobblet } from "./content";

const pieceClasses = {
  light: "w-[52%] border bg-[#dedede]",
  dark: "w-[52%] border bg-(--home-ink)",
  stack: "w-[72%] border-2 bg-white after:aspect-square after:w-[55%] after:rounded-[50%] after:bg-(--home-ink) after:content-['']",
};

const boards: { size: 3 | 5; pieces: Partial<Record<number, "light" | "dark" | "stack">> }[] = [
  { size: 3, pieces: { 0: "light", 2: "dark", 4: "stack", 6: "dark", 8: "light" } },
  { size: 5, pieces: { 2: "light", 6: "dark", 8: "light", 12: "stack", 16: "light", 18: "dark", 22: "dark" } },
];

function BoardPreview() {
  return (
    <figure className={projectClasses.heroFigure}>
      <div className={`${projectClasses.demoFrame} grid grid-cols-2 gap-[clamp(0.75rem,3vw,2.125rem)] p-[clamp(0.75rem,2.2vw,1.625rem)]`} aria-hidden="true">
        {boards.map(({ size, pieces }) => (
          <div className="grid justify-items-center gap-2.5" key={size}>
            <span className="text-portfolio-small font-semibold text-home-muted">{size} × {size}</span>
            <div className={`grid aspect-square w-full max-w-51 border-bs border-s border-[#999] bg-white ${size === 5 ? "grid-cols-5 grid-rows-5" : "grid-cols-3 grid-rows-3"}`}>
              {Array.from({ length: size * size }, (_, index) => {
                const piece = pieces[index];
                return (
                  <span className="grid place-items-center border-be border-e border-[#999]" key={index}>
                    {piece && <span className={`grid aspect-square place-items-center rounded-[50%] border-(--home-ink) ${pieceClasses[piece]}`} />}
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
    <article id="gobblet" className={projectClasses.project} aria-labelledby="gobblet-title">
      <div className={projectClasses.hero} data-project-intro>
        <div>
          <p className={projectClasses.eyebrow}>โปรเจกต์ถัดไป</p>
          <h2 id="gobblet-title" className={projectClasses.heroTitle}>{gobblet.title}</h2>
          <p className={projectClasses.subtitle}>{gobblet.subtitle}</p>
          <div className={`${projectClasses.intro} [&_p+p]:mbs-2.5`}>
            <p>{gobblet.context}</p>
            <p>{gobblet.development}</p>
          </div>
          <a className={projectClasses.heroLink} href="#gobblet-gameplay">
            ดูวิธีเล่นและงานที่ผมรับผิดชอบ <span aria-hidden="true">↓</span>
          </a>
        </div>
        <BoardPreview />
      </div>

      <section id="gobblet-gameplay" className={projectClasses.section} aria-labelledby="gobblet-gameplay-title">
        <h3 id="gobblet-gameplay-title" className={projectClasses.sectionTitle}>เกมนี้เล่นอย่างไร?</h3>
        <ol className={projectClasses.flow} role="list">
          {gobblet.rules.map(({ title, description }) => (
            <li key={title} className={projectClasses.flowItem}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <div className={projectClasses.example}>
          <h4>งานที่ผมรับผิดชอบ</h4>
          <p>{gobblet.role}</p>
        </div>
      </section>

      <section id="gobblet-development" className={projectClasses.section} aria-labelledby="gobblet-development-title">
        <h3 id="gobblet-development-title" className={projectClasses.sectionTitle}>ขั้นตอนการพัฒนา Gobblet</h3>
        <ProjectDisclosures ordered items={gobblet.developmentSteps.map(({ title, description }) => ({
          id: title,
          title,
          content: <p className={projectClasses.developmentDescription}>{description}</p>,
        }))} />
      </section>

      <ProjectProblems id="gobblet-problems" headingLevel={3} topics={gobblet.topics.map((topic) => ({
        id: topic.id,
        title: topic.title,
        heading: topic.heading,
        content: (
          <div className={projectClasses.problemWriteup}>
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

      <ProjectTechStack id="gobblet-tech-stack" groups={gobblet.technologies} headingLevel={3} />
    </article>
  );
}
