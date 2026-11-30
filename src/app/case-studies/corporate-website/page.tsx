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
      <dl className="work-details">
        <div>
          <dt>โจทย์และปัญหา</dt>
          <dd>{topic.problem}</dd>
        </div>
        <div>
          <dt>งานที่ทำและวิธีแก้</dt>
          <dd>{topic.approach}</dd>
        </div>
        <div>
          <dt>ผลที่ตรวจสอบได้</dt>
          <dd>{topic.outcome}</dd>
        </div>
      </dl>
      {topic.id === "blog-mobile-ui" && (
        <figure className="example">
          <figcaption>ตัวอย่างจำลองการจัดเนื้อหาตามพื้นที่แสดงผล</figcaption>
          <p>
            สมมติว่าบทความมีภาพปกและคำโปรย บนเดสก์ท็อปวางภาพคู่กับคำโปรยได้
            เมื่ออ่านบนมือถือให้ภาพกับคำโปรยเรียงลงมาในคอลัมน์เดียว
            เพื่อให้เนื้อหาทั้งสองส่วนใช้ความกว้างของจอได้เต็มที่
          </p>
        </figure>
      )}
    </section>
  );
}

export default function CorporateWebsiteCaseStudy() {
  return (
    <SiteFrame page="case-study">
      <PageHeading label="กรณีศึกษาฝึกงาน" title={caseStudy.title}>
        {caseStudy.context}
      </PageHeading>

      <div className="case-layout">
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
