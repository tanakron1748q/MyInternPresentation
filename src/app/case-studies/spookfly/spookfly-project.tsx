import Image from "next/image";
import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import { ProjectTechStack } from "@/components/project-tech-stack";
import { projectClasses } from "@/components/project-classes";
import { spookfly } from "./content";

const screenshotFrame = "[&_img]:block [&_img]:h-auto [&_img]:w-full [&_img]:rounded-portfolio-control [&_img]:border [&_img]:border-home-line";
const caption = "mbs-2 text-[0.8125rem] text-home-muted";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/spookfly`;

export function SpookflyProject() {
  return (
    <article id="spookfly" className={projectClasses.project} aria-labelledby="spookfly-title">
      <div className={projectClasses.hero} data-project-intro>
        <div>
          <h2 id="spookfly-title" className={projectClasses.heroTitle}>{spookfly.title}</h2>
          <p className={projectClasses.subtitle}>{spookfly.subtitle}</p>
          <div className={projectClasses.intro}>
            <p>{spookfly.context}</p>
            <p className="mbs-3">{spookfly.role}</p>
          </div>
          <div className={projectClasses.heroLinks}>
            <a className={projectClasses.heroLink} href="#spookfly-gameplay">ดูวิธีเล่น <span aria-hidden="true">↓</span></a>
            <a className={projectClasses.heroLink} href="#spookfly-problems">ดูปัญหาและวิธีแก้ <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <figure className="w-[min(100%,24rem)] justify-self-center">
          <div className={`grid grid-cols-2 gap-[clamp(0.5rem,2vw,1rem)] ${screenshotFrame}`}>
            <Image src={`${media}/blade.webp`} alt="ตัวละครผีรออยู่หน้าใบมีดหมุนสองข้างทาง" width={365} height={754} unoptimized />
            <Image src={`${media}/fire.webp`} alt="ตัวละครผีอยู่ในฉากที่มีลูกไฟและเหลือพลังชีวิตหนึ่งหัวใจ" width={365} height={754} unoptimized />
          </div>
          <figcaption className={caption}>ภาพระหว่างเล่น แสดงใบมีดหมุน ลูกไฟ และพลังชีวิตด้านล่าง</figcaption>
        </figure>
      </div>

      <section id="spookfly-gameplay" className={projectClasses.section} aria-labelledby="spookfly-gameplay-title">
        <h3 id="spookfly-gameplay-title" className={projectClasses.sectionTitle}>เกมนี้เล่นอย่างไร?</h3>
        <ol className={projectClasses.flow} role="list">
          {spookfly.rules.map(({ title, description }) => (
            <li key={title} className={projectClasses.flowItem}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="spookfly-development" className={projectClasses.section} aria-labelledby="spookfly-development-title">
        <h3 id="spookfly-development-title" className={projectClasses.sectionTitle}>ขั้นตอนการพัฒนา Spooky Fly</h3>
        <ProjectDisclosures ordered items={spookfly.developmentSteps.map(({ id, title, description }) => ({
          id,
          title,
          content: <p className={projectClasses.developmentDescription}>{description}</p>,
        }))} />
      </section>

      <ProjectProblems id="spookfly-problems" headingLevel={3} topics={spookfly.topics.map(({ id, title, heading, problem, approach, outcome }) => ({
        id,
        title,
        heading,
        content: (
          <>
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
            {id === "spookfly-hazard-playtest" && (
              <figure className={`mbs-6 max-inline-224 ${screenshotFrame}`}>
                <Image
                  src={`${media}/creator.webp`}
                  alt="หน้า Level Creator มีแผนผังด่านตรงกลาง รายการกับดักด้านขวา และปุ่ม Playtest ด้านบน"
                  width={1267}
                  height={604}
                  unoptimized
                />
                <figcaption className={caption}>
                  หน้า Level Creator สำหรับวางกับดักตามระยะและเลือกจุดเริ่ม Playtest{" "}
                  <a href={`${media}/creator.webp`}>เปิดภาพเต็ม</a>
                </figcaption>
              </figure>
            )}
          </>
        ),
      }))} />

      <ProjectTechStack id="spookfly-tech-stack" groups={spookfly.technologies} headingLevel={3} />
    </article>
  );
}
