import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import { ProjectTechStack } from "@/components/project-tech-stack";
import { projectClasses } from "@/components/project-classes";
import { squest } from "./content";

const exampleChoices = [
  { letter: "A", answer: "พุธ", percent: 16 },
  { letter: "B", answer: "ศุกร์", percent: 41, hasPlayer: true },
  { letter: "C", answer: "โลก", percent: 29 },
  { letter: "D", answer: "อังคาร", percent: 14 },
];

function QuizPreview() {
  return (
    <figure className={projectClasses.heroFigure}>
      <div className={`${projectClasses.demoFrame} p-[clamp(0.75rem,3vw,1.75rem)]`}>
        <div className="flex items-center justify-between gap-2.5 rounded-md border border-home-line bg-white px-[clamp(0.5rem,2vw,0.875rem)] py-2.5 leading-[1.45]">
          <span className="text-portfolio-small font-semibold">ดาวเคราะห์ดวงใดอยู่ใกล้ดวงอาทิตย์ที่สุด?</span>
          <span className="rounded-sm bg-(--home-ink) px-2 py-1 text-[0.8125rem] whitespace-nowrap text-white tabular-nums">08 วิ</span>
        </div>
        <ul className="m-0 grid list-none grid-cols-4 gap-[clamp(0.25rem,1.4vw,0.875rem)] px-0 pt-12 pb-0" role="list">
          {exampleChoices.map(({ letter, answer, percent, hasPlayer }) => (
            <li key={letter} className="relative grid justify-items-center gap-0.5 rounded-sm border border-be-[0.375rem] border-[#999] bg-white px-0.5 py-[0.45rem] text-center text-[clamp(0.75rem,2.8vw,0.9375rem)] leading-[1.4]">
              {hasPlayer && <span className="absolute inset-be-full inset-s-1/2 h-5.5 w-4 rounded-[0.4rem_0.4rem_0.125rem_0.125rem] bg-(--home-ink) [transform:translateX(-50%)] before:absolute before:inset-be-[calc(100%+0.125rem)] before:inset-s-1/2 before:aspect-square before:w-3 before:rounded-[50%] before:bg-inherit before:[transform:translateX(-50%)] before:content-['']" aria-hidden="true" />}
              <span className="text-[0.75rem] font-semibold text-home-muted">{letter}</span>
              <span>{answer}</span>
              <strong className="text-[clamp(0.875rem,3.5vw,1.25rem)] tabular-nums">{percent}%</strong>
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
    <article id="squest" className={projectClasses.project} aria-labelledby="squest-title">
      <div className={projectClasses.hero} data-project-intro>
        <div>
          <h2 id="squest-title" className={projectClasses.heroTitle}>{squest.title}</h2>
          <p className={projectClasses.subtitle}>{squest.subtitle}</p>
          <div className={`${projectClasses.intro} [&_p+p]:mbs-2.5`}>
            <p>{squest.context}</p>
            <p>{squest.role}</p>
          </div>
          <a className={projectClasses.heroLink} href="#squest-gameplay">
            ดูวิธีเล่น <span aria-hidden="true">↓</span>
          </a>
        </div>
        <QuizPreview />
      </div>

      <section id="squest-gameplay" className={projectClasses.section} aria-labelledby="squest-gameplay-title">
        <h3 id="squest-gameplay-title" className={projectClasses.sectionTitle}>เกมนี้เล่นอย่างไร?</h3>
        <ol className={projectClasses.flow} role="list">
          {squest.rules.map(({ title, description }) => (
            <li key={title} className={projectClasses.flowItem}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="squest-development" className={projectClasses.section} aria-labelledby="squest-development-title">
        <h3 id="squest-development-title" className={projectClasses.sectionTitle}>ขั้นตอนการพัฒนา Squest Game</h3>
        <ProjectDisclosures ordered items={squest.developmentSteps.map(({ id, title, description }) => ({
          id,
          title,
          content: <p className={projectClasses.developmentDescription}>{description}</p>,
        }))} />
      </section>

      <ProjectProblems id="squest-problems" headingLevel={3} topics={squest.topics.map(({ id, title, heading, problem, approach, outcome }) => ({
        id,
        title,
        heading,
        content: (
          <div className={projectClasses.problemWriteup}>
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
