import Image from "next/image";
import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import { ProjectTechStack } from "@/components/project-tech-stack";
import styles from "@/components/project-page.module.css";
import { betterStorage } from "./content";

const reviewImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/better-storage/upload-review.webp`;

export function BetterStorageProject() {
  return (
    <article id="better-storage" className={styles.project} aria-labelledby="better-storage-title">
      <div className={styles.hero} data-project-intro>
        <div>
          <h2 id="better-storage-title" className={styles.heroTitle}>{betterStorage.title}</h2>
          <p className={styles.subtitle}>{betterStorage.subtitle}</p>
          <p className={styles.intro}>{betterStorage.context}</p>
          <p className={`${styles.intro} ${styles.sectionIntro}`}>{betterStorage.role}</p>
          <div className={styles.heroLinks}>
            <a className={styles.heroLink} href="#better-storage-workflow">ดูวิธีใช้งาน <span aria-hidden="true">↓</span></a>
            <a className={styles.heroLink} href="#better-storage-problems">ดูปัญหาและวิธีแก้ <span aria-hidden="true">↓</span></a>
            <a className={styles.heroLink} href={betterStorage.repository}>ดูซอร์สบน GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <figure className={styles.projectScreenshot}>
          <a href={reviewImage} aria-label="เปิดภาพหน้าตรวจข้อมูลก่อนอัปโหลดขนาดเต็ม">
            <Image
              src={reviewImage}
              alt="หน้าตรวจข้อมูลก่อนอัปโหลด แสดงไฟล์ทดสอบสองรายการพร้อมหมวดหมู่และโมเดล"
              width={1470}
              height={907}
              unoptimized
            />
          </a>
          <figcaption>ภาพจากการทดสอบหน้าตรวจข้อมูลก่อนยืนยันอัปโหลดสองภาพ</figcaption>
        </figure>
      </div>

      <section id="better-storage-workflow" className={styles.section} aria-labelledby="better-storage-workflow-title">
        <h3 id="better-storage-workflow-title" className={styles.sectionTitle}>ทีมใช้คลังผลงานอย่างไร?</h3>
        <ol className={styles.flow} role="list">
          {betterStorage.workflow.map(({ title, description }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="better-storage-development" className={styles.section} aria-labelledby="better-storage-development-title">
        <h3 id="better-storage-development-title" className={styles.sectionTitle}>ขั้นตอนการพัฒนา Better Storage</h3>
        <ProjectDisclosures ordered items={betterStorage.developmentSteps.map(
          ({ id, title, description, frontend, backend, commit }) => ({
            id: `better-storage-${id}`,
            title,
            content: (
              <>
                {description ? (
                  <p className={styles.developmentDescription}>{description}</p>
                ) : (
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
                )}
                {commit && <a className={styles.heroLink} href={`${betterStorage.repository}/commit/${commit}`}>ดู commit ของงานนี้</a>}
              </>
            ),
          }),
        )} />
      </section>

      <ProjectProblems id="better-storage-problems" headingLevel={3} topics={betterStorage.problems.map(
        ({ id, title, heading, problem, approach, outcome, commit }) => ({
          id: `better-storage-${id}`,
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
              <a className={styles.heroLink} href={`${betterStorage.repository}/commit/${commit}`}>ดู commit ที่แก้ปัญหานี้</a>
            </>
          ),
        }),
      )} />

      <ProjectTechStack id="better-storage-tech-stack" groups={betterStorage.technologies} headingLevel={3} />
    </article>
  );
}
