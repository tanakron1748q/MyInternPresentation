import Image from "next/image";
import type { caseStudy } from "../content";
import styles from "./topic.module.css";

type TopicId = (typeof caseStudy.topics)[number]["id"];

const careersSteps = [
  { title: "สถานะตำแหน่งงาน", description: "ทีมตั้งสถานะผ่าน CMS" },
  { title: "กรอกใบสมัคร", description: "กรอกข้อมูลและรับทราบเงื่อนไข" },
  { title: "ตรวจข้อมูล", description: "ทบทวนคำตอบก่อนยืนยัน" },
];

export function TopicIllustration({ topic }: { topic: TopicId }) {
  switch (topic) {
    case "portfolio":
      return (
        <figure className={styles.figure}>
          <div className={styles.window}>
            <div className={styles.windowBar} aria-hidden="true">
              <span /><span /><span />
            </div>
            <Image
              className={styles.gallery}
              src="/case-studies/codesmash/masonry.jpg"
              alt="การ์ดภาพสถาปัตยกรรมขนาดต่างกัน เรียงชิดกันเป็นกลุ่ม"
              width={1080}
              height={491}
              unoptimized
            />
          </div>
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
