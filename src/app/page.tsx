import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { SiteFrame } from "@/components/site-frame";
import { caseStudy } from "./case-studies/corporate-website/content";

function PortfolioExample() {
  return (
    <figure className="portfolio-example">
      <figcaption>
        <strong>ตัวอย่างการจัดการ์ดแบบ Masonry</strong>
        <span>ข้อมูลสมมติสำหรับอธิบายรูปแบบ</span>
      </figcaption>
      <div className="example-columns">
        <div>
          <div className="example-item example-item-tall">
            <span>เว็บไซต์</span>
            <strong>หน้าแนะนำกิจกรรม</strong>
            <p>รวมกำหนดการและรายละเอียดสำหรับผู้เข้าร่วม</p>
          </div>
          <div className="example-item">
            <span>แกลเลอรี</span>
            <strong>ภาพกิจกรรม</strong>
          </div>
        </div>
        <div>
          <div className="example-item">
            <span>บทความ</span>
            <strong>คู่มือเริ่มต้น</strong>
          </div>
          <div className="example-item example-item-tall">
            <span>เว็บไซต์</span>
            <strong>โครงการอาสา</strong>
            <p>เล่าที่มาของโครงการและวิธีเข้าร่วม</p>
          </div>
        </div>
      </div>
    </figure>
  );
}

export default function Home() {
  return (
    <SiteFrame page="home">
      <div className="home-intro">
        <PageHeading title="บันทึกการฝึกงาน">
          ช่วงแรกของการฝึกงาน ผมทำเว็บไซต์ต้นแบบร่วมกับทีม
          งานที่ผมรับผิดชอบมีทั้งหน้าแสดงผลงาน หน้าบทความบนมือถือ และแบบฟอร์มสมัครงาน
        </PageHeading>
      </div>

      <section aria-labelledby="case-preview-title">
        <div className="case-preview">
          <div className="case-preview-copy">
            <h2 id="case-preview-title">{caseStudy.title}</h2>
            <p>
              ผมเชื่อมรายการผลงานจาก Payload CMS เข้ากับหน้า Portfolio
              แล้วใช้ Masonry จัดการ์ดที่มีความสูงต่างกันให้อยู่บนกริดเดียวกัน
            </p>
            <Link className="case-link" href={caseStudy.href}>อ่านกรณีศึกษา</Link>
          </div>
          <PortfolioExample />
        </div>

        <ul className="preview-topics" aria-label="หัวข้องานในกรณีศึกษา">
          {caseStudy.topics.map((topic) => (
            <li key={topic.id}>
              <h3>
                <Link href={`${caseStudy.href}#${topic.id}`}>{topic.title}</Link>
              </h3>
              <p>{topic.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </SiteFrame>
  );
}
