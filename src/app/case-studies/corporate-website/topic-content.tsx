import { MasonryPreview } from "@/components/masonry-preview";
import type { caseStudy } from "./content";
import { PayloadApiCode } from "./payload-api-code";
import { PayloadSearchForm } from "./payload-search-form";
import styles from "./topic-content.module.css";

type Topic = (typeof caseStudy.topics)[number];

const careersSteps = [
  { title: "สถานะตำแหน่งงาน", description: "ทีมตั้งสถานะผ่าน CMS" },
  { title: "กรอกใบสมัคร", description: "กรอกข้อมูลและรับทราบเงื่อนไข" },
  { title: "ตรวจข้อมูล", description: "ทบทวนคำตอบก่อนยืนยัน" },
];

export function TopicContent({
  topic,
  headingLevel = 2,
}: {
  topic: Topic;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const sections = [
    { heading: "ปัญหา", text: topic.problem },
    { heading: "วิธีที่ผมใช้", text: topic.approach },
    { heading: "ผลลัพธ์", text: topic.outcome },
  ];

  return (
    <div className={styles.body}>
      <div className={styles.copy}>
        {sections.map(({ heading, text }) => (
          <section key={heading}>
            <Heading className={styles.heading}>{heading}</Heading>
            <p>{text}</p>
          </section>
        ))}
      </div>
      {topic.id === "payload-api" ? (
        <>
          <PayloadSearchForm headingLevel={headingLevel} />
          <PayloadApiCode headingLevel={headingLevel} />
        </>
      ) : (
        <TopicIllustration topic={topic.id} />
      )}
    </div>
  );
}

function TopicIllustration({ topic }: { topic: Exclude<Topic["id"], "payload-api"> }) {
  switch (topic) {
    case "portfolio":
      return (
        <figure className={styles.figure}>
          <MasonryPreview />
          <figcaption>ภาพจำลองการจัดการ์ดหลายความสูงแบบ Masonry</figcaption>
        </figure>
      );

    case "blog-mobile-ui":
      return (
        <figure className={styles.figure}>
          <div className={styles.devices} aria-hidden="true">
            <div className={styles.device}>
              <div className={styles.articleTitle} />
              <div className={styles.articlePhoto} />
              <div className={styles.articleLine} />
              <div className={styles.articleLine} />
              <div className={styles.articleLine} />
            </div>
            <div className={`${styles.device} ${styles.phone}`}>
              <div className={styles.articleTitle} />
              <div className={styles.articlePhoto} />
              <div className={styles.articleLine} />
              <div className={styles.articleLine} />
              <div className={styles.articleLine} />
            </div>
          </div>
          <figcaption>
            ภาพจำลองบทความบนเดสก์ท็อปและมือถือ แสดงการปรับสัดส่วนรูปและข้อความให้เข้ากับหน้าจอ
          </figcaption>
        </figure>
      );

    case "careers":
      return (
        <figure className={styles.figure}>
          <ol className={styles.steps} role="list">
            {careersSteps.map(({ title, description }) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <figcaption>ขั้นตอนของแบบฟอร์มสมัครงานต้นแบบ</figcaption>
        </figure>
      );
  }
}
