import type { Metadata } from "next";
import Link from "next/link";
import { MasonryPreview } from "@/components/masonry-preview";
import { caseStudy } from "./case-studies/corporate-website/content";
import { TopicContent } from "./case-studies/corporate-website/topic-content";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "CODESMASH",
  description: caseStudy.context,
};

const contentFlow = [
  { title: "หน้าแอดมิน", description: "ทีมแก้ชื่อ รูป และหมวดหมู่ของผลงาน" },
  { title: "Collections", description: "จัดข้อมูลเป็นชุด เช่น ผลงานและตำแหน่งงาน" },
  { title: "หน้าเว็บ Next.js", description: "นำข้อมูลไปแสดงเป็นการ์ดและใช้กับตัวกรอง" },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <section className={styles.hero} aria-labelledby="project-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>บันทึกการฝึกงาน</p>
            <h1 id="project-title">CODESMASH</h1>
            <p className={styles.subtitle}>ต้นแบบเว็บไซต์องค์กร</p>
            <p className={styles.intro}>
              ทีมฝึกงานรวมผลงาน บทความ และตำแหน่งงานไว้ในเว็บไซต์เดียว
              ผมรับผิดชอบการเชื่อมข้อมูลผลงาน ปรับหน้า Blog บนมือถือ
              และพัฒนาต้นแบบฟอร์มสมัครงาน
            </p>
            <a className={styles.heroLink} href="#payload">
              ดูว่าเว็บไซต์จัดการเนื้อหาอย่างไร <span aria-hidden="true">↓</span>
            </a>
          </div>

          <figure className={styles.heroFigure}>
            <MasonryPreview priority />
            <figcaption>ภาพจำลองหน้า Portfolio ของเว็บไซต์</figcaption>
          </figure>
        </section>

        <section id="payload" className={styles.section} aria-labelledby="payload-title">
          <h2 id="payload-title">Payload CMS คืออะไร?</h2>
          <p className={styles.sectionIntro}>
            Payload CMS เป็นระบบจัดการเนื้อหาแบบ Headless ทีมเพิ่มหรือแก้ไขข้อมูลในหน้าแอดมิน
            ส่วนหน้าเว็บ Next.js ดึงข้อมูลนั้นไปจัดวางให้ผู้เข้าชมเห็น
          </p>

          <ol className={styles.flow} role="list">
            {contentFlow.map(({ title, description }, index) => (
              <li key={title}>
                {index > 0 && <span className={styles.flowArrow} aria-hidden="true">→</span>}
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>

          <div className={styles.example}>
            <h3>ตัวอย่างในโปรเจกต์</h3>
            <p>
              เมื่อทีมเพิ่มผลงานใน CMS หน้า Portfolio จะนำรูป ชื่อ และหมวดหมู่มาใช้ในรายการผลงานและตัวกรอง
            </p>
          </div>

          <div className={styles.cmsDetails}>
            <div>
              <h3>Collections เก็บข้อมูลแบบไหน?</h3>
              <p>
                ชุดผลงานเก็บชื่อ รูป และหมวดหมู่ ส่วนชุดตำแหน่งงานมีสถานะเปิดรับที่ทีมเปลี่ยนได้จากหน้าแอดมิน
              </p>
            </div>
            <div>
              <h3>หน้าเว็บเอาข้อมูลไปใช้อย่างไร?</h3>
              <p>
                Next.js ใช้ชื่อและรูปทำการ์ดผลงาน ใช้หมวดหมู่ทำตัวกรอง
                และจัดจำนวนคอลัมน์ให้เหมาะกับขนาดจอ
              </p>
            </div>
          </div>
        </section>

        <section id="problems" className={styles.section} aria-labelledby="problems-title">
          <h2 id="problems-title">ปัญหาที่เจอระหว่างพัฒนา</h2>
          <p className={styles.sectionIntro}>
            กดที่หัวข้อเพื่อเปิดหรือพับรายละเอียดของแต่ละปัญหา
          </p>
          <ul className={styles.problemList} role="list">
            {caseStudy.topics.map((topic) => (
              <li key={topic.id}>
                <details>
                  <summary className={styles.problemSummary}>
                    <strong>{topic.title}</strong>
                    <span className={styles.problemHeading}>{topic.heading}</span>
                    <span className={styles.problemChevron} aria-hidden="true" />
                  </summary>
                  <div className={styles.problemContent}>
                    <TopicContent topic={topic} headingLevel={3} />
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <footer className={styles.footer}>
          <span>บันทึกการฝึกงาน · CODESMASH</span>
          <Link href={caseStudy.href}>กรณีศึกษาเว็บไซต์องค์กร</Link>
        </footer>
      </div>
    </main>
  );
}
