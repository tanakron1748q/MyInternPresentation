import { MasonryPreview } from "@/components/masonry-preview";
import type { caseStudy } from "./content";
import { PayloadApiCode } from "./payload-api-code";
import { PayloadSearchForm } from "./payload-search-form";
import styles from "./topic-content.module.css";

type Topic = (typeof caseStudy.topics)[number];

const topicFigure = "rounded-portfolio-control border border-[#dadada] bg-[#f5f5f5] p-[clamp(0.75rem,2vw,1.125rem)] portfolio-mobile:w-full portfolio-mobile:max-w-136 [&_figcaption]:mbs-2.5 [&_figcaption]:text-[0.875rem] [&_figcaption]:text-[#555]";
const articleDevice = "grid gap-1.5 overflow-hidden border border-[#dadada] bg-white p-[clamp(0.5rem,1.2vw,0.8125rem)]";
const articleTitle = "h-1.5 w-[62%] rounded-xs bg-[#737373]";
const articleLine = "h-1 rounded-xs bg-[#cecece] last:w-3/5";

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
    <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] [align-items:start] gap-[clamp(2rem,5vw,4.375rem)] portfolio-mobile:grid-cols-1">
      <div className="grid max-inline-152 gap-6 [&_p]:text-[#555]">
        {sections.map(({ heading, text }) => (
          <section key={heading}>
            <Heading className="mbe-1.5 text-[clamp(1.25rem,1.1rem+0.4vw,1.4375rem)]!">{heading}</Heading>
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
        <figure className={topicFigure}>
          <MasonryPreview />
          <figcaption>ภาพจำลองการจัดการ์ดหลายความสูงแบบ Masonry</figcaption>
        </figure>
      );

    case "blog-mobile-ui":
      return (
        <figure className={topicFigure}>
          <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] [align-items:end] gap-[clamp(0.5rem,2vw,1rem)]" aria-hidden="true">
            <div className={`${articleDevice} rounded-[calc(var(--radius-control)-2px)]`}>
              <div className={articleTitle} />
              <div className={`${styles.articlePhoto} aspect-[2.45]`} />
              <div className={articleLine} />
              <div className={articleLine} />
              <div className={articleLine} />
            </div>
            <div className={`${articleDevice} rounded-xl`}>
              <div className={articleTitle} />
              <div className={`${styles.articlePhoto} ${styles.phonePhoto} aspect-[1.05]`} />
              <div className={articleLine} />
              <div className={articleLine} />
              <div className={articleLine} />
            </div>
          </div>
          <figcaption>
            ภาพจำลองบทความบนเดสก์ท็อปและมือถือ แสดงการปรับสัดส่วนรูปและข้อความให้เข้ากับหน้าจอ
          </figcaption>
        </figure>
      );

    case "careers":
      return (
        <figure className={topicFigure}>
          <ol className="m-0 grid list-none gap-2.5 p-0" role="list">
            {careersSteps.map(({ title, description }) => (
              <li key={title} className="rounded-[calc(var(--radius-control)-2px)] border border-[#dadada] bg-white px-3 py-2 text-portfolio-small">
                <strong>{title}</strong>
                <p className="text-[0.875rem] text-[#555]">{description}</p>
              </li>
            ))}
          </ol>
          <figcaption>ขั้นตอนของแบบฟอร์มสมัครงานต้นแบบ</figcaption>
        </figure>
      );
  }
}
