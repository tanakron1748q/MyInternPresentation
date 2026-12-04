import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { SiteFrame } from "@/components/site-frame";
import { caseStudy, caseStudyTopicHref } from "./case-studies/corporate-website/content";

export default function Home() {
  return (
    <SiteFrame page="home">
      <div className="home-heading">
        <PageHeading title="บันทึกการฝึกงาน">
          ผมบันทึกงานพัฒนาเว็บไซต์ที่ทำร่วมกับทีมช่วงแรกของการฝึกงาน
          ตั้งแต่เชื่อมข้อมูลผลงานกับ CMS ไปจนถึงปรับหน้าเว็บบนมือถือและทำต้นแบบฟอร์มสมัครงาน
        </PageHeading>
      </div>

      <section className="project-spread" aria-labelledby="project-title">
        <div className="project-cover">
          <div>
            <p className="project-period">{caseStudy.period}</p>
            <h2 id="project-title">{caseStudy.title}</h2>
            <p className="project-description">
              ต้นแบบเว็บไซต์ที่รวมผลงาน บทความ และตำแหน่งงานไว้ในที่เดียว
            </p>
          </div>
          <Link className="primary-link" href={caseStudy.href}>
            อ่านกรณีศึกษา <span className="link-arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="project-index">
          <h3>งานที่ผมรับผิดชอบ</h3>
          <ul className="preview-topics">
            {caseStudy.topics.map((topic) => (
              <li key={topic.id}>
                <Link className="topic-link" href={caseStudyTopicHref(topic.id)}>
                  <div>
                    <h4>{topic.title}</h4>
                    <p>{topic.summary}</p>
                  </div>
                  <span className="link-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteFrame>
  );
}
