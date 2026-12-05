import type { Metadata } from "next";
import Link from "next/link";
import { DogMascot } from "@/components/dog-mascot";
import { MasonryPreview } from "@/components/masonry-preview";
import { PortfolioIntro } from "@/components/portfolio-intro";
import { PortfolioNavbar } from "@/components/portfolio-navbar";
import { ProjectDisclosures } from "@/components/project-disclosures";
import { ProjectIndex } from "@/components/project-index";
import { ProjectProblems } from "@/components/project-problems";
import { TechStack } from "@/components/project-tech-stack";
import { projectClasses } from "@/components/project-classes";
import { BetterStorageProject } from "./case-studies/better-storage/better-storage-project";
import { CarCareAiProject } from "./case-studies/carcare-ai/carcare-ai-project";
import { caseStudy } from "./case-studies/corporate-website/content";
import { PortfolioDataFlow } from "./case-studies/corporate-website/portfolio-data-flow";
import { TopicContent } from "./case-studies/corporate-website/topic-content";
import { GobbletProject } from "./case-studies/gobblet/gobblet-project";
import { PrototypeProject } from "./case-studies/prototypes/prototype-project";
import { SpookflyProject } from "./case-studies/spookfly/spookfly-project";
import { SquestProject } from "./case-studies/squest/squest-project";
import { CompanyProfile } from "./company/company-profile";
import { FigmaComponentsLesson } from "./figma-components/figma-components-lesson";
import { GitWorkflowLesson } from "./git-workflow/git-workflow-lesson";
import { InternshipRole } from "./internship-role/internship-role";

export const metadata: Metadata = {
  title: { absolute: "ธนกร ปัญจสุนทร | Internship Portfolio" },
  description:
    "รวมผลงานฝึกงานที่ CodeSmash ทั้งเว็บไซต์ เกม และแอป พร้อมเล่าบทบาทที่รับผิดชอบ วิธีแก้ปัญหาระหว่างพัฒนา และสิ่งที่ได้เรียนรู้จากการทำงานเป็นทีม",
};

const contentFlow = [
  { title: "หน้าแอดมิน", description: "ทีมแก้ชื่อ รูป และหมวดหมู่ของผลงาน" },
  {
    title: "Collections",
    description: "จัดข้อมูลเป็นชุด เช่น ผลงานและตำแหน่งงาน",
  },
  {
    title: "หน้าเว็บ Next.js",
    description: "นำข้อมูลไปแสดงเป็นการ์ดและใช้กับตัวกรอง",
  },
];

export default function Home() {
  const content = (
    <main
      id="main-content"
      className="portfolio-home min-h-screen bg-white text-[1rem] leading-[1.7] text-(color:--home-ink)"
      tabIndex={-1}
    >
      <div className="mx-auto w-[min(100%_-_2_*_var(--gutter),71.25rem)]">
        <PortfolioIntro />
        <ProjectIndex />
        <CompanyProfile />
        <InternshipRole />
        <GitWorkflowLesson />
        <FigmaComponentsLesson />
        <section
          id="codesmash"
          className={`${projectClasses.project} ${projectClasses.hero}`}
          aria-labelledby="project-title"
          data-project-intro
        >
          <div>
            <p className={projectClasses.eyebrow}>บันทึกการฝึกงาน</p>
            <h2 id="project-title" className={projectClasses.heroTitle}>
              CODESMASH
            </h2>
            <p className={projectClasses.subtitle}>ต้นแบบเว็บไซต์องค์กร</p>
            <p className={projectClasses.intro}>
              ทีมฝึกงานรวมผลงาน บทความ และตำแหน่งงานไว้ในเว็บไซต์เดียว
              ผมรับผิดชอบการเชื่อมข้อมูลผลงาน ปรับหน้า Blog บนมือถือ
              และพัฒนาต้นแบบฟอร์มสมัครงาน
            </p>
          </div>

          <figure className={projectClasses.heroFigure}>
            <MasonryPreview />
            <figcaption>ภาพจำลองหน้า Portfolio ของเว็บไซต์</figcaption>
          </figure>
        </section>

        <section
          id="payload"
          className={projectClasses.section}
          aria-labelledby="payload-title"
        >
          <h2 id="payload-title">Payload CMS คืออะไร?</h2>
          <p className={projectClasses.sectionIntro}>
            Payload CMS เป็นระบบจัดการเนื้อหาแบบ Headless
            ทีมเพิ่มหรือแก้ไขข้อมูลในหน้าแอดมิน ส่วนหน้าเว็บ Next.js
            ดึงข้อมูลนั้นไปจัดวางให้ผู้เข้าชมเห็น
          </p>

          <ol className={projectClasses.flow} role="list">
            {contentFlow.map(({ title, description }, index) => (
              <li key={title} className={projectClasses.flowItem}>
                {index > 0 && (
                  <span className={projectClasses.flowArrow} aria-hidden="true">
                    →
                  </span>
                )}
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>

          <div className={projectClasses.example}>
            <h3>ตัวอย่างในโปรเจกต์</h3>
            <p>
              เมื่อทีมเพิ่มผลงานใน CMS หน้า Portfolio จะนำรูป ชื่อ
              และหมวดหมู่มาใช้ในรายการผลงานและตัวกรอง
            </p>
          </div>

          <div className={projectClasses.cmsDetails}>
            <div>
              <h3>Collections เก็บข้อมูลแบบไหน?</h3>
              <p>
                ชุดผลงานเก็บชื่อ รูป และหมวดหมู่
                ส่วนชุดตำแหน่งงานมีสถานะเปิดรับที่ทีมเปลี่ยนได้จากหน้าแอดมิน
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

        <section
          id="codesmash-development"
          className={projectClasses.section}
          aria-labelledby="codesmash-development-title"
        >
          <h2 id="codesmash-development-title">ขั้นตอนการพัฒนา CODESMASH</h2>
          <ProjectDisclosures
            ordered
            items={caseStudy.developmentSteps.map(
              ({ id, title, description, frontend, backend }) => ({
                id,
                title,
                content: description ? (
                  <>
                    <p className={projectClasses.sectionIntro}>{description}</p>
                    {id === "figma-design" ? <PortfolioDataFlow /> : null}
                  </>
                ) : (
                  <div className={projectClasses.developmentWork}>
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
              }),
            )}
          />
        </section>

        <ProjectProblems
          topics={caseStudy.topics.map((topic) => ({
            id: topic.id,
            title: topic.title,
            heading: topic.heading,
            content: <TopicContent topic={topic} headingLevel={3} />,
          }))}
        />

        <TechStack id="codesmash-tech-stack" groups={caseStudy.technologies} />

        <GobbletProject />

        <SquestProject />

        <PrototypeProject />

        <SpookflyProject />

        <BetterStorageProject />

        <CarCareAiProject />

        <footer className="flex flex-wrap justify-between gap-x-4 gap-y-2 mbs-2.5 border-bs border-home-line pbs-5 pbe-[clamp(3.5rem,7vw,6.75rem)] text-[0.875rem] text-home-muted [&_a:hover]:decoration-2">
          <span>
            บันทึกการฝึกงาน · CODESMASH, Gobblet, Squest Game, Spooky Fly,
            Better Storage และ CarCare AI
          </span>
          <Link href={caseStudy.href}>กรณีศึกษาเว็บไซต์องค์กร</Link>
        </footer>
      </div>
      <DogMascot />
    </main>
  );

  return (
    <>
      <a className="skip-link z-11!" href="#main-content">
        ข้ามไปยังเนื้อหา
      </a>
      <PortfolioNavbar />
      {content}
    </>
  );
}
