import Image from "next/image";
import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import { ProjectTechStack } from "@/components/project-tech-stack";
import styles from "@/components/project-page.module.css";
import { carCare } from "./content";

const quotationImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/carcare-ai/quotation-thai.webp`;

export function CarCareAiProject() {
  return (
    <article id="carcare-ai" className={styles.project} aria-labelledby="carcare-ai-title">
      <div className={styles.hero} data-project-intro>
        <div>
          <h2 id="carcare-ai-title" className={styles.heroTitle}>{carCare.title}</h2>
          <p className={styles.subtitle}>{carCare.subtitle}</p>
          <p className={styles.intro}>{carCare.context}</p>
          <p className={`${styles.intro} ${styles.sectionIntro}`}>{carCare.role}</p>
          <div className={styles.heroLinks}>
            <a className={styles.heroLink} href="#carcare-ai-workflow">ดูวิธีสแกนเอกสาร <span aria-hidden="true">↓</span></a>
            <a className={styles.heroLink} href="#carcare-ai-problems">ดูปัญหาและวิธีแก้ <span aria-hidden="true">↓</span></a>
            <a className={styles.heroLink} href={carCare.repository}>ดูซอร์สบน GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <figure className={styles.projectScreenshot}>
          <a href={quotationImage} aria-label="เปิดภาพใบเสนอราคาทดสอบขนาดเต็ม">
            <Image
              src={quotationImage}
              alt="ใบเสนอราคาจำลองที่มีรายการกรองน้ำมันเครื่องและผ้าเบรก พร้อมรหัสอะไหล่ จำนวน และราคาต่อหน่วย"
              width={1024}
              height={760}
              sizes="(max-width: 760px) calc(100vw - 32px), 570px"
              unoptimized
            />
          </a>
          <figcaption>ใบเสนอราคาจำลองจากชุดทดสอบที่ใช้ตรวจการอ่านรหัสอะไหล่ จำนวน และราคา</figcaption>
        </figure>
      </div>

      <section id="carcare-ai-workflow" className={styles.section} aria-labelledby="carcare-ai-workflow-title">
        <h3 id="carcare-ai-workflow-title" className={styles.sectionTitle}>แอปสแกนเอกสารอย่างไร?</h3>
        <ol className={styles.flow} role="list">
          {carCare.workflow.map(({ title, description }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="carcare-ai-development" className={styles.section} aria-labelledby="carcare-ai-development-title">
        <h3 id="carcare-ai-development-title" className={styles.sectionTitle}>ขั้นตอนการพัฒนา CarCare AI</h3>
        <ProjectDisclosures ordered items={carCare.developmentSteps.map(({ id, title, frontend, backend, source }) => ({
          id,
          title,
          content: (
            <>
              <div className={styles.developmentWork}>
                <div>
                  <h4>Frontend</h4>
                  <p>{frontend}</p>
                </div>
                <div>
                  <h4>Backend</h4>
                  <p>{backend}</p>
                </div>
              </div>
              <a className={styles.heroLink} href={`${carCare.repository}/${source}`}>ดูการเปลี่ยนแปลงบน GitHub</a>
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
              <div className={styles.problemWriteup}>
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
              <div className={styles.heroLinks}>
                {additionalSource ? (
                  <>
                    <a className={styles.heroLink} href={`${carCare.repository}/${additionalSource}`}>ดู PR งานสแกนใบขับขี่</a>
                    <a className={styles.heroLink} href={`${carCare.repository}/${source}`}>ดู PR งานสแกนใบเสนอราคา</a>
                  </>
                ) : (
                  <a className={styles.heroLink} href={`${carCare.repository}/${source}`}>ดู commit ที่แก้ปัญหานี้</a>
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
