import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { SiteFrame } from "@/components/site-frame";
import { caseStudy } from "./case-studies/corporate-website/content";

const topicPreviews = {
  portfolio: (
    <div className="preview-window portfolio-sketch">
      <div className="preview-window-bar">Portfolio</div>
      <div className="masonry-sketch">
        <div>
          <span>หน้าแนะนำกิจกรรม</span>
          <span>ภาพกิจกรรม</span>
        </div>
        <div>
          <span>คู่มือเริ่มต้น</span>
          <span>โครงการอาสา</span>
        </div>
      </div>
    </div>
  ),
  "blog-mobile-ui": (
    <div className="responsive-sketch">
      <div className="preview-window blog-desktop">
        <div className="preview-window-bar">เดสก์ท็อป</div>
        <div className="blog-layout-sketch">
          <span>ภาพปก</span>
          <span>คำโปรย</span>
        </div>
      </div>
      <div className="preview-window blog-phone">
        <div className="preview-window-bar">มือถือ</div>
        <div className="blog-layout-sketch">
          <span>ภาพปก</span>
          <span>คำโปรย</span>
        </div>
      </div>
    </div>
  ),
  careers: (
    <div className="preview-window careers-sketch">
      <div className="preview-window-bar">แบบฟอร์มสมัครงาน</div>
      <div className="form-sketch">
        <span>ตำแหน่งงาน</span>
        <span>ข้อมูลผู้สมัคร</span>
        <span>รับทราบเงื่อนไข</span>
      </div>
    </div>
  ),
};

export default function Home() {
  return (
    <SiteFrame page="home">
      <PageHeading
        title="บันทึกการฝึกงาน"
        action={
          <Link className="primary-link" href={caseStudy.href}>อ่านกรณีศึกษา</Link>
        }
      >
        ช่วงแรกของการฝึกงาน ผมทำเว็บไซต์ต้นแบบร่วมกับทีม
        รับผิดชอบหน้าแสดงผลงาน หน้าบทความบนมือถือ และแบบฟอร์มสมัครงาน
      </PageHeading>

      <section className="project-gallery" aria-labelledby="case-preview-title">
        <div className="gallery-heading">
          <h2 id="case-preview-title">{caseStudy.title}</h2>
          <p>ตัวอย่างจำลองจากสามส่วนของเว็บไซต์</p>
        </div>

        <ul className="preview-topics" aria-label="หัวข้องานในกรณีศึกษา">
          {caseStudy.topics.map((topic) => (
            <li key={topic.id}>
              <Link className="topic-card" href={`${caseStudy.href}#${topic.id}`}>
                <div className={`topic-preview topic-preview--${topic.id}`} aria-hidden="true">
                  {topicPreviews[topic.id]}
                </div>
                <div className="topic-card-body">
                  <h3>{topic.title}</h3>
                  <p>{topic.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteFrame>
  );
}
