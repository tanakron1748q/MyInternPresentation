import { Fragment } from "react";
import { CodeBlock } from "@/components/code-block";
import codeStyles from "@/components/code-block.module.css";
import { PortfolioContextSection } from "@/components/portfolio-context-section";
import styles from "@/components/project-page.module.css";
import lessonStyles from "./git-workflow.module.css";

const title = "บทเรียน Git และ Gitflow";
const intro = "ผมฝึกใช้ Git และการทำงานแบบ Gitflow ที่ CodeSmash โดยแบ่งงานลงในแต่ละสาขา ตรวจโค้ดก่อนรวม และแก้ข้อขัดแย้งเมื่อต้องรวมงานของทีม";

const branches = [
  { name: "feature/*", description: "แยกจาก develop เพื่อให้แต่ละคนพัฒนาฟีเจอร์ของตัวเอง" },
  { name: "develop", description: "รวมฟีเจอร์ที่ตรวจแล้วและทดสอบการทำงานร่วมกัน" },
  { name: "main", description: "เก็บโค้ดที่พร้อมใช้งานเมื่อทีมเตรียมออกรุ่น" },
];

const steps = [
  {
    title: "อัปเดต develop แล้วแยกสาขา",
    description: "สลับไปที่ develop แล้วรับงานล่าสุดจาก origin การระบุ --ff-only ให้ Git หยุดหากประวัติของสองสาขาแยกกัน จากนั้นสร้างและสลับไปยังสาขาฟีเจอร์",
    commands: ["git switch develop", "git pull --ff-only origin develop", "git switch -c feature/blog-mobile"],
  },
  {
    title: "ตรวจไฟล์และบันทึกการเปลี่ยนแปลง",
    description: "หลังแก้ blog.css ให้ดูสถานะและส่วนที่เปลี่ยน เลือกไฟล์เข้า staging ตรวจสิ่งที่จะบันทึก แล้วสร้าง commit พร้อมข้อความสรุปงาน",
    commands: ["git status", "git diff", "git add blog.css", "git diff --staged", 'git commit -m "Fix mobile blog layout"'],
  },
  {
    title: "รับงานล่าสุดและส่งสาขาให้ทีมตรวจ",
    description: "ขณะอยู่บนสาขาฟีเจอร์ ให้ดึงข้อมูลล่าสุดจาก origin แล้วรวมโค้ดจาก origin/develop หากเกิดข้อขัดแย้ง ให้แก้ตามตัวอย่างด้านล่างก่อนทดสอบและส่งสาขาขึ้น origin ตัวเลือก -u เชื่อมสาขาในเครื่องกับสาขาบน remote",
    commands: ["git fetch origin", "git merge origin/develop", "git push -u origin feature/blog-mobile"],
  },
  {
    title: "ตรวจ Pull Request แล้วรวมเข้า develop",
    description: "เปิด Pull Request จากสาขาฟีเจอร์เข้า develop ให้ทีมตรวจ diff ทดสอบหน้า Blog บนมือถือและเดสก์ท็อป แล้วแก้ข้อเสนอแนะก่อนอนุมัติ ตัวอย่างคำสั่งด้านล่างแสดงการรวมเมื่อทีมใช้ Git ในเครื่องและอนุมัติงานแล้ว",
    commands: ["git switch develop", "git pull --ff-only origin develop", "git merge --no-ff origin/feature/blog-mobile"],
  },
];

const conflict = [
  "<<<<<<< HEAD",
  ".blog-grid { gap: 12px; }",
  "=======",
  ".blog-grid { gap: 24px; }",
  ">>>>>>> origin/develop",
].join("\n");

export function GitWorkflowLesson() {
  return (
    <PortfolioContextSection id="git-workflow" title={title} intro={intro}>
      <section className={styles.section} aria-labelledby="git-branches">
        <h3 id="git-branches" className={styles.sectionTitle}>หน้าที่ของแต่ละสาขา</h3>
        <ol className={styles.flow} role="list">
          {branches.map(({ name, description }, index) => (
            <li key={name}>
              {index > 0 && <span className={styles.flowArrow} aria-hidden="true">→</span>}
              <h4><code>{name}</code></h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${styles.section} ${lessonStyles.reading}`} aria-labelledby="git-example">
        <h3 id="git-example" className={styles.sectionTitle}>ตัวอย่างประกอบการปรับหน้า Blog บนมือถือ</h3>
        <p className={styles.sectionIntro}>ทำงานบนสาขา <code>feature/blog-mobile</code> ตั้งแต่เตรียมสาขาจนถึงส่งให้ทีมตรวจและรวมโค้ด</p>
        <ol className={lessonStyles.steps}>
          {steps.map(({ title, description, commands }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
              <CodeBlock caption="ตัวอย่างคำสั่ง" language="Shell">
                {commands.map((command, index) => (
                  <Fragment key={command}>
                    {index > 0 && "\n"}<span className={codeStyles.tokenFunction}>git</span>{command.slice(3)}
                  </Fragment>
                ))}
              </CodeBlock>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${styles.section} ${lessonStyles.reading}`} aria-labelledby="git-conflict">
        <h3 id="git-conflict" className={styles.sectionTitle}>ตัวอย่างการแก้ Merge Conflict</h3>
        <p className={styles.sectionIntro}>
          ถ้าสาขาฟีเจอร์กับ develop แก้ระยะห่างของการ์ดในบรรทัดเดียวกัน ให้ใช้ <code>git status</code> ดูไฟล์ที่ขัดแย้งกัน แล้วเปิดดูการเปลี่ยนแปลงทั้งสองฝั่ง
        </p>
        <CodeBlock caption="blog.css" language="เครื่องหมายจาก Git">{conflict}</CodeBlock>
        <p className={styles.sectionIntro}>
          คุยกับทีมและคงระยะ 24px บนเดสก์ท็อป โดยใช้ Media Query ลดเป็น 12px บนมือถือ เอาเครื่องหมายขัดแย้งออก แล้วทดสอบทั้งสองขนาดจอ จากนั้นใช้ <code>git add blog.css</code> เพื่อบันทึกว่าแก้ไฟล์แล้ว และใช้ <code>git merge --continue</code> เพื่อจบการรวมก่อนส่งงาน
        </p>
      </section>

      <section className={styles.section} aria-labelledby="git-sources">
        <h3 id="git-sources" className={styles.sectionTitle}>แหล่งอ้างอิง</h3>
        <p className={styles.sectionIntro}>บทบาทของสาขาอ้างอิงจากสไลด์ฝึกงานหน้า 4 ตัวอย่างคำสั่งอ้างอิงจากคู่มือ Git</p>
        <ul>
          <li><a href="https://git-scm.com/docs/user-manual.html">คู่มือ Git</a></li>
          <li><a href="https://nvie.com/posts/a-successful-git-branching-model/">บทความต้นฉบับ Gitflow โดย Vincent Driessen</a></li>
        </ul>
      </section>
    </PortfolioContextSection>
  );
}
