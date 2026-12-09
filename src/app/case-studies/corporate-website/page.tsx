import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { SiteFrame } from "@/components/site-frame";
import { caseStudy, caseStudyTopicHref } from "./content";

export const metadata: Metadata = {
  title: caseStudy.title,
  description: caseStudy.context,
};

const contents = [
  { id: "context", title: "บริบทและบทบาท" },
  ...caseStudy.topics,
  { id: "lessons", title: "สิ่งที่เรียนรู้และข้อเสนอแนะ" },
];

const articleSection = "[&+section]:mt-[clamp(1.5rem,3.5vw,2.5rem)] [&+section]:border-t [&+section]:border-(--line) [&+section]:pt-[clamp(1.5rem,3.5vw,2.5rem)] [&_p]:text-(--muted) [&_p+p]:mt-[0.85rem] [&_p+h3]:mt-[0.85rem]";
const factRow = "[@media(max-width:36rem)]:grid [@media(max-width:36rem)]:grid-cols-[5.25rem_minmax(0,1fr)] [@media(max-width:36rem)]:items-baseline [@media(max-width:36rem)]:gap-[0.4rem]";
const sectionHeading = "mb-[0.7rem] scroll-mt-4 text-(length:--text-section)";
const subheading = "mb-[0.3rem] text-(length:--text-body)";
const exampleScreen = "grid gap-1 rounded-portfolio-control border border-(--line) bg-(--paper) p-[0.35rem] text-center [&>span]:grid [&>span]:min-h-8 [&>span]:place-items-center [&>span]:rounded-sm [&>span]:bg-(--surface) [&>span]:p-[0.2rem] [&>span]:text-(--muted) [&>span:first-child]:bg-(--accent-wash) [&>span:first-child]:text-(--accent-deep)";

function WorkSection({ topic }: { topic: (typeof caseStudy.topics)[number] }) {
  return (
    <section className={articleSection} aria-labelledby={topic.id}>
      <h2 className={sectionHeading} id={topic.id} tabIndex={-1}>
        {topic.title}
      </h2>
      <p>{topic.problem}</p>
      <p>{topic.approach}</p>
      <p className="border-s-2 border-(--accent) ps-[0.85rem] font-semibold text-(--ink)!">{topic.outcome}</p>
      {topic.id === "blog-mobile-ui" && (
        <figure className="mt-4 rounded-(--radius-panel) border border-(--line) bg-(--surface) p-[clamp(0.75rem,2vw,1.2rem)]">
          <figcaption className="mb-[0.65rem] font-semibold">ตัวอย่างการวางภาพปกและคำโปรย</figcaption>
          <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-[0.65rem] text-portfolio-small">
            <div>
              <p>เดสก์ท็อป</p>
              <div className={`${exampleScreen} grid-cols-2`} role="group" aria-label="วางสองส่วนข้างกัน">
                <span>ภาพปก</span>
                <span>คำโปรย</span>
              </div>
            </div>
            <div>
              <p>มือถือ</p>
              <div className={exampleScreen} role="group" aria-label="เรียงสองส่วนจากบนลงล่าง">
                <span>ภาพปก</span>
                <span>คำโปรย</span>
              </div>
            </div>
          </div>
        </figure>
      )}
      <p>
        <Link href={caseStudyTopicHref(topic.id)}>อ่านรายละเอียด {topic.title}</Link>
      </p>
    </section>
  );
}

export default function CorporateWebsiteCaseStudy() {
  return (
    <SiteFrame page="case-study">
      <section className="pbs-[clamp(1.5rem,4.5vw,3.5rem)] pbe-[clamp(1.4rem,3.5vw,2.5rem)]" aria-labelledby="page-title" data-page-intro>
        <nav className="mb-[0.6rem] flex items-baseline gap-2 text-portfolio-small text-(--muted)" aria-label="ตำแหน่งปัจจุบัน">
          <Link href="/">หน้าแรก</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">กรณีศึกษา</span>
        </nav>
        <PageHeading title={caseStudy.title}>
          {caseStudy.context}
        </PageHeading>
        <dl className="mt-[clamp(1.25rem,3vw,1.8rem)] grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)_minmax(0,0.65fr)] gap-x-5 gap-y-[0.7rem] rounded-(--radius-panel) border border-(--line) bg-(--surface) px-[1.1rem] py-[0.85rem] [@media(max-width:36rem)]:grid-cols-1 [@media(max-width:36rem)]:gap-[0.45rem]" aria-label="ข้อมูลโครงการ">
          <div className={factRow}>
            <dt className="text-portfolio-small text-(--muted)">ช่วงพัฒนา</dt>
            <dd className="font-semibold">{caseStudy.period}</dd>
          </div>
          <div className={factRow}>
            <dt className="text-portfolio-small text-(--muted)">เครื่องมือ</dt>
            <dd className="font-semibold">Next.js, Payload CMS, Figma</dd>
          </div>
          <div className={factRow}>
            <dt className="text-portfolio-small text-(--muted)">สถานะ</dt>
            <dd className="font-semibold">ต้นแบบ</dd>
          </div>
        </dl>
      </section>

      <div className="grid grid-cols-[minmax(0,1.58fr)_minmax(13rem,0.52fr)] [align-items:start] gap-[clamp(1.5rem,6vw,5.75rem)] border-t border-(--line) pt-[clamp(1.4rem,3vw,2.5rem)] [@media(max-width:50rem)]:grid-cols-1">
        <nav className="[@media(width>50rem)]:col-start-2 [@media(width>50rem)]:row-start-1 [@media(width>50rem)_and_(min-height:34rem)]:sticky [@media(width>50rem)_and_(min-height:34rem)]:top-4" id="case-topics" aria-labelledby="contents-title" tabIndex={-1}>
          <h2 id="contents-title" className="mb-2 text-(length:--text-body)">ในกรณีศึกษานี้</h2>
          <ul className="m-0 list-none border-t border-(--line) p-0">
            {contents.map(({ id, title }) => (
              <li key={id}>
                <a className="flex min-h-11 items-center border-b border-(--line) text-portfolio-small text-(--muted)! no-underline hover:text-(--accent)! hover:underline" href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="w-full min-w-0 max-w-184 [@media(width>50rem)]:col-start-1 [@media(width>50rem)]:row-start-1" aria-label="รายละเอียดกรณีศึกษา">
          <section className={articleSection} aria-labelledby="context">
            <h2 className={sectionHeading} id="context" tabIndex={-1}>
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

          <section className={articleSection} aria-labelledby="lessons">
            <h2 className={sectionHeading} id="lessons" tabIndex={-1}>
              สิ่งที่เรียนรู้และข้อเสนอแนะ
            </h2>
            <h3 className={subheading}>สิ่งที่เรียนรู้</h3>
            <p>
              การร่างหน้าจอและแยกคอมโพเนนต์ใน Figma ทำให้ผมเห็นว่าส่วนใดใช้ซ้ำได้
              การเชื่อมหน้าจอกับ Payload CMS ทำให้เข้าใจว่าการออกแบบข้อมูลส่งผลต่อการแสดงผลอย่างไร
              การปรับ Blog และเมนูช่วยให้ผมฝึกตรวจงานตามขนาดหน้าจอหลายแบบ
              ส่วนงาน Careers ทำให้ผมได้ฝึกคำนึงถึงการปกป้องข้อมูลที่ผู้สมัครกรอก
            </p>
            <h3 className={subheading}>ข้อเสนอแนะ</h3>
            <p>
              วางโครงหน้าและระบุคอมโพเนนต์ที่จะใช้ร่วมกันก่อนเขียนโค้ด
              ทดลองเครื่องมือใหม่กับงานชิ้นเล็ก ๆ
              และอ่านพร้อมทดสอบโค้ดที่ AI ช่วยเขียนทีละส่วนก่อนรวมเข้ากับงานของทีม
            </p>
          </section>

          <Link className="mt-6 inline-flex min-h-11 items-center gap-4 rounded-portfolio-control border border-(--line) px-[0.9rem] py-[0.6rem] text-portfolio-small font-semibold no-underline hover:border-(--accent)" href="/">กลับหน้าแรก</Link>
        </article>
      </div>
    </SiteFrame>
  );
}
