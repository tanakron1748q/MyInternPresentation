import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { SiteFrame } from "@/components/site-frame";
import { caseStudy } from "./case-studies/corporate-website/content";

export default function Home() {
  return (
    <SiteFrame page="home">
      <PageHeading label="ผลงานช่วงแรก" title="บันทึกการฝึกงาน">
        ประสบการณ์พัฒนาเว็บไซต์ร่วมกับทีม ตั้งแต่จัดการเนื้อหาผ่าน CMS
        ไปจนถึงปรับหน้าเว็บสำหรับมือถือและทำต้นแบบแบบฟอร์มสมัครงาน
      </PageHeading>

      <section className="case-preview" aria-labelledby="case-preview-title">
        <div className="case-preview-heading">
          <div>
            <p className="case-preview-label">กรณีศึกษา</p>
            <h2 id="case-preview-title">{caseStudy.title}</h2>
          </div>
          <Link className="case-link" href={caseStudy.href}>
            อ่านกรณีศึกษา <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ul className="preview-topics">
          {caseStudy.topics.map((topic) => (
            <li key={topic.id}>
              <h3>{topic.title}</h3>
              <p>{topic.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </SiteFrame>
  );
}
