import Image from "next/image";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { SiteFrame } from "@/components/site-frame";
import { caseStudy } from "./case-studies/corporate-website/content";

export default function Home() {
  return (
    <SiteFrame page="home">
      <section className="home-hero" aria-labelledby="page-title">
        <PageHeading
          label="ผลงานช่วงแรก"
          title={
            <>
              <span>บันทึก</span>
              <span>การฝึกงาน</span>
            </>
          }
          action={
            <Link className="case-link" href={caseStudy.href}>
              อ่านกรณีศึกษา <span aria-hidden="true">→</span>
            </Link>
          }
        >
          พัฒนาเว็บไซต์ร่วมกับทีม ตั้งแต่จัดการเนื้อหาผ่าน CMS ไปจนถึงปรับหน้าเว็บสำหรับมือถือและทำต้นแบบแบบฟอร์มสมัครงาน
        </PageHeading>

        <figure className="hero-figure">
          <Image
            src="/images/corporate-prototype.webp"
            alt="ภาพจำลองหน้าเว็บไซต์เดียวกันบนแล็ปท็อปและมือถือ"
            width={1448}
            height={1086}
            unoptimized
            loading="eager"
            fetchPriority="high"
          />
          <figcaption>ภาพประกอบจำลองแนวคิดเว็บไซต์</figcaption>
        </figure>
      </section>

      <section className="case-preview" aria-labelledby="case-preview-title">
        <div className="case-preview-heading">
          <h2 id="case-preview-title">{caseStudy.title}</h2>
          <p>งานที่ทำในกรณีศึกษานี้</p>
        </div>
        <ul className="preview-topics">
          {caseStudy.topics.map((topic) => (
            <li key={topic.id}>
              <Link href={`${caseStudy.href}#${topic.id}`}>
                <h3>{topic.title}</h3>
                <span className="topic-arrow" aria-hidden="true">→</span>
                <p>{topic.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteFrame>
  );
}
