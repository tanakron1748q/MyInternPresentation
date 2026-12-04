import type { Metadata } from "next";
import Link from "next/link";
import { DogMascot } from "@/components/dog-mascot";
import { MasonryPreview } from "@/components/masonry-preview";
import { PortfolioNavbar } from "@/components/portfolio-navbar";
import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectProblems } from "@/components/project-problems";
import { ProjectTechStack } from "@/components/project-tech-stack";
import styles from "@/components/project-page.module.css";
import { BetterStorageProject } from "./case-studies/better-storage/better-storage-project";
import { CarCareAiProject } from "./case-studies/carcare-ai/carcare-ai-project";
import { caseStudy } from "./case-studies/corporate-website/content";
import { TopicContent } from "./case-studies/corporate-website/topic-content";
import { GobbletProject } from "./case-studies/gobblet/gobblet-project";
import { PrototypeProject } from "./case-studies/prototypes/prototype-project";
import { SpookflyProject } from "./case-studies/spookfly/spookfly-project";
import { SquestProject } from "./case-studies/squest/squest-project";

export const metadata: Metadata = {
  title: "CODESMASH, Gobblet, Squest Game, Spooky Fly, Better Storage และ CarCare AI",
  description: "บันทึกงานฝึกงานจากเว็บไซต์องค์กร CODESMASH เกม Gobblet, Squest Game และ Spooky Fly คลังผลงาน Better Storage และแอป CarCare AI",
};

const contentFlow = [
  { title: "หน้าแอดมิน", description: "ทีมแก้ชื่อ รูป และหมวดหมู่ของผลงาน" },
  { title: "Collections", description: "จัดข้อมูลเป็นชุด เช่น ผลงานและตำแหน่งงาน" },
  { title: "หน้าเว็บ Next.js", description: "นำข้อมูลไปแสดงเป็นการ์ดและใช้กับตัวกรอง" },
];

export default function Home() {
  const content = (
    <main className={styles.page}>
      <div className={styles.container}>
        <section id="codesmash" className={styles.hero} aria-labelledby="project-title" data-page-intro>
          <div>
            <p className={styles.eyebrow}>บันทึกการฝึกงาน</p>
            <h1 id="project-title" className={styles.heroTitle}>CODESMASH</h1>
            <p className={styles.subtitle}>ต้นแบบเว็บไซต์องค์กร</p>
            <p className={styles.intro}>
              ทีมฝึกงานรวมผลงาน บทความ และตำแหน่งงานไว้ในเว็บไซต์เดียว
              ผมรับผิดชอบการเชื่อมข้อมูลผลงาน ปรับหน้า Blog บนมือถือ
              และพัฒนาต้นแบบฟอร์มสมัครงาน
            </p>
            <div className={styles.heroLinks}>
              <a className={styles.heroLink} href="#payload">
                ดูว่าเว็บไซต์จัดการเนื้อหาอย่างไร <span aria-hidden="true">↓</span>
              </a>
              <a className={styles.heroLink} href="#squest">ข้ามไป Squest Game <span aria-hidden="true">↓</span></a>
              <a className={styles.heroLink} href="#spookfly">ข้ามไป Spooky Fly <span aria-hidden="true">↓</span></a>
              <a className={styles.heroLink} href="#better-storage">ข้ามไป Better Storage <span aria-hidden="true">↓</span></a>
              <a className={styles.heroLink} href="#carcare-ai">ข้ามไป CarCare AI <span aria-hidden="true">↓</span></a>
              <a className={styles.heroLink} href="#game-prototypes">ลองเล่นเกมต้นแบบ <span aria-hidden="true">↓</span></a>
            </div>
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

        <section id="codesmash-development" className={styles.section} aria-labelledby="codesmash-development-title">
          <h2 id="codesmash-development-title">ขั้นตอนการพัฒนา CODESMASH</h2>
          <ProjectDisclosures ordered items={caseStudy.developmentSteps.map(({ id, title, frontend, backend }) => ({
            id,
            title,
            content: (
              <div className={styles.developmentWork}>
                <div>
                  <h3>Frontend</h3>
                  <p>{frontend}</p>
                </div>
                <div>
                  <h3>Backend</h3>
                  <p>{backend}</p>
                </div>
              </div>
            ),
          }))} />
        </section>

        <ProjectProblems topics={caseStudy.topics.map((topic) => ({
          id: topic.id,
          title: topic.title,
          heading: topic.heading,
          content: <TopicContent topic={topic} headingLevel={3} />,
        }))} />

        <ProjectTechStack id="codesmash-tech-stack" groups={caseStudy.technologies} />

        <GobbletProject />

        <SquestProject />

        <SpookflyProject />

        <BetterStorageProject />

        <CarCareAiProject />

        <PrototypeProject />

        <footer className={styles.footer}>
          <span>บันทึกการฝึกงาน · CODESMASH, Gobblet, Squest Game, Spooky Fly, Better Storage และ CarCare AI</span>
          <Link href={caseStudy.href}>กรณีศึกษาเว็บไซต์องค์กร</Link>
        </footer>
      </div>
      <DogMascot />
    </main>
  );

  return (
    <>
      <PortfolioNavbar />
      {content}
    </>
  );
}
