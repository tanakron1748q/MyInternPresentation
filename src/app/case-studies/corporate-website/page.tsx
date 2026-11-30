import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { SiteFrame } from "@/components/site-frame";
import { caseStudy } from "./content";

export const metadata: Metadata = {
  title: caseStudy.title,
  description: caseStudy.context,
};

const contents = [
  { id: "context", title: "บริบทและบทบาท" },
  ...caseStudy.topics,
  { id: "lessons", title: "สิ่งที่เรียนรู้และข้อเสนอแนะ" },
];

function WorkSection({ topic }: { topic: (typeof caseStudy.topics)[number] }) {
  return (
    <section className="article-section" aria-labelledby={topic.id}>
      <h2 id={topic.id} tabIndex={-1}>
        {topic.title}
      </h2>
      <p>{topic.problem}</p>
      <p>{topic.approach}</p>
      <p className="work-outcome">{topic.outcome}</p>
      {topic.id === "blog-mobile-ui" && (
        <figure className="example">
          <figcaption>ตัวอย่างการวางภาพปกและคำโปรย</figcaption>
          <div className="example-layouts">
            <div>
              <p>เดสก์ท็อป</p>
              <div className="example-screen example-wide" role="group" aria-label="วางสองส่วนข้างกัน">
                <span>ภาพปก</span>
                <span>คำโปรย</span>
              </div>
            </div>
            <div>
              <p>มือถือ</p>
              <div className="example-screen" role="group" aria-label="เรียงสองส่วนจากบนลงล่าง">
                <span>ภาพปก</span>
                <span>คำโปรย</span>
              </div>
            </div>
          </div>
        </figure>
      )}
    </section>
  );
}

export default function CorporateWebsiteCaseStudy() {
  return (
    <SiteFrame page="case-study">
      <section className="case-hero" aria-labelledby="page-title">
        <nav className="breadcrumb" aria-label="ตำแหน่งปัจจุบัน">
          <Link href="/">หน้าแรก</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">กรณีศึกษา</span>
        </nav>
        <PageHeading title={caseStudy.title}>
          {caseStudy.context}
        </PageHeading>
      </section>

      <div className="case-layout">
        <aside className="case-side" aria-label="ข้อมูลโครงการและสารบัญ">
          <section aria-labelledby="case-facts-title">
            <h2 id="case-facts-title">ข้อมูลโครงการ</h2>
            <dl className="case-facts">
              <div>
                <dt>บทบาท</dt>
                <dd>พัฒนาเว็บไซต์ร่วมกับทีม</dd>
              </div>
              <div>
                <dt>เครื่องมือ</dt>
                <dd>Next.js, Payload CMS, Figma</dd>
              </div>
              <div>
                <dt>สถานะ</dt>
                <dd><span className="status-label">ต้นแบบ</span></dd>
              </div>
            </dl>
          </section>

          <nav className="contents" aria-labelledby="contents-title">
            <h2 id="contents-title">ในกรณีศึกษานี้</h2>
            <ul>
              {contents.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="case-article" aria-label="รายละเอียดกรณีศึกษา">
          <section className="article-section" aria-labelledby="context">
            <h2 id="context" tabIndex={-1}>
              บริบทและบทบาท
            </h2>
            <p>
              พี่เลี้ยงมอบโจทย์ให้ทีมพัฒนาเว็บไซต์ต้นแบบและให้คำแนะนำเรื่องการวางโครงหน้าจอ
              ทีมใช้ Gitflow แยกงานและรวมการเปลี่ยนแปลงระหว่างพัฒนา
            </p>
            <p>{caseStudy.role}</p>
          </section>

          {caseStudy.topics.map((topic) => (
            <WorkSection key={topic.id} topic={topic} />
          ))}

          <section className="article-section" aria-labelledby="lessons">
            <h2 id="lessons" tabIndex={-1}>
              สิ่งที่เรียนรู้และข้อเสนอแนะ
            </h2>
            <h3>สิ่งที่เรียนรู้</h3>
            <p>
              การร่างหน้าจอและแยกคอมโพเนนต์ใน Figma ทำให้ผมเห็นว่าส่วนใดใช้ซ้ำได้
              การเชื่อมหน้าจอกับ Payload CMS ทำให้เข้าใจว่าการออกแบบข้อมูลส่งผลต่อการแสดงผลอย่างไร
              การปรับ Blog และเมนูช่วยให้ผมฝึกตรวจงานตามขนาดหน้าจอหลายแบบ
              ส่วนงาน Careers ทำให้ผมได้ฝึกคำนึงถึงการปกป้องข้อมูลที่ผู้สมัครกรอก
            </p>
            <h3>ข้อเสนอแนะ</h3>
            <p>
              วางโครงหน้าและระบุคอมโพเนนต์ที่จะใช้ร่วมกันก่อนเขียนโค้ด
              ทดลองเครื่องมือใหม่กับงานชิ้นเล็ก ๆ
              และอ่านพร้อมทดสอบโค้ดที่ AI ช่วยเขียนทีละส่วนก่อนรวมเข้ากับงานของทีม
            </p>
          </section>

          <Link className="back-link" href="/">กลับหน้าแรก</Link>
        </article>
      </div>
    </SiteFrame>
  );
}
