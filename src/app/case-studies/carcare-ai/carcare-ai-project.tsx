import Image from "next/image";
import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import { ProjectTechStack } from "@/components/project-tech-stack";
import { projectClasses } from "@/components/project-classes";
import { carCare } from "./content";

const quotationImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/carcare-ai/quotation-thai.webp`;

export function CarCareAiProject() {
  return (
    <article id="carcare-ai" className={projectClasses.project} aria-labelledby="carcare-ai-title">
      <div className={projectClasses.hero} data-project-intro>
        <div>
          <h2 id="carcare-ai-title" className={projectClasses.heroTitle}>{carCare.title}</h2>
          <p className={projectClasses.subtitle}>{carCare.subtitle}</p>
          <p className={projectClasses.intro}>{carCare.context}</p>
          <p className={`${projectClasses.intro} ${projectClasses.sectionIntro}`}>{carCare.role}</p>
          <div className={projectClasses.heroLinks}>
            <a className={projectClasses.heroLink} href="#carcare-ai-workflow">ดูวิธีสแกนเอกสาร <span aria-hidden="true">↓</span></a>
            <a className={projectClasses.heroLink} href="#carcare-ai-problems">ดูปัญหาและวิธีแก้ <span aria-hidden="true">↓</span></a>
            <a className={projectClasses.heroLink} href={carCare.repository}>ดูซอร์สบน GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <figure className={projectClasses.projectScreenshot}>
          <a className="block" href={quotationImage} aria-label="เปิดภาพใบเสนอราคาทดสอบขนาดเต็ม">
            <Image
              src={quotationImage}
              alt="ใบเสนอราคาจำลองที่มีรายการกรองน้ำมันเครื่องและผ้าเบรก พร้อมรหัสอะไหล่ จำนวน และราคาต่อหน่วย"
              width={1024}
              height={760}
              sizes="(max-width: 760px) calc(100vw - 32px), 570px"
              unoptimized
            />
          </a>
          <figcaption className="text-[0.8125rem]">ใบเสนอราคาจำลองจากชุดทดสอบที่ใช้ตรวจการอ่านรหัสอะไหล่ จำนวน และราคา</figcaption>
        </figure>
      </div>

      <section id="carcare-ai-workflow" className={projectClasses.section} aria-labelledby="carcare-ai-workflow-title">
        <h3 id="carcare-ai-workflow-title" className={projectClasses.sectionTitle}>แอปสแกนเอกสารอย่างไร?</h3>
        <ol className={projectClasses.flow} role="list">
          {carCare.workflow.map(({ title, description }) => (
            <li key={title} className={projectClasses.flowItem}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="carcare-ai-development" className={projectClasses.section} aria-labelledby="carcare-ai-development-title">
        <h3 id="carcare-ai-development-title" className={projectClasses.sectionTitle}>ขั้นตอนการพัฒนา CarCare AI</h3>
        <ProjectDisclosures ordered items={carCare.developmentSteps.map(({ id, title, frontend, backend, source }) => ({
          id,
          title,
          content: (
            <>
              <div className={projectClasses.developmentWork}>
                <div>
                  <h4>Frontend</h4>
                  <p>{frontend}</p>
                </div>
                <div>
                  <h4>Backend</h4>
                  <p>{backend}</p>
                </div>
              </div>
              <a className={projectClasses.heroLink} href={`${carCare.repository}/${source}`}>ดูการเปลี่ยนแปลงบน GitHub</a>
            </>
          ),
        }))} />
      </section>

      <ProjectProblems id="carcare-ai-problems" headingLevel={3} topics={carCare.problems.map(
        ({ id, title, heading, problem, approach, outcome, source, additionalSource }) => ({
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
              <div className={projectClasses.heroLinks}>
                {additionalSource ? (
                  <>
                    <a className={projectClasses.heroLink} href={`${carCare.repository}/${additionalSource}`}>ดู PR งานสแกนใบขับขี่</a>
                    <a className={projectClasses.heroLink} href={`${carCare.repository}/${source}`}>ดู PR งานสแกนใบเสนอราคา</a>
                  </>
                ) : (
                  <a className={projectClasses.heroLink} href={`${carCare.repository}/${source}`}>ดู commit ที่แก้ปัญหานี้</a>
                )}
              </div>
            </>
          ),
        }),
      )} />

      <ProjectTechStack id="carcare-ai-tech-stack" groups={carCare.technologies} headingLevel={3} />
    </article>
  );
}
