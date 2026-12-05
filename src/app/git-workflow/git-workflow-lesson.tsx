import { CodeBlock } from "@/components/code-block";
import { PortfolioContextSection } from "@/components/portfolio-context-section";
import { projectClasses } from "@/components/project-classes";
import { GitBranchGraph } from "./git-branch-graph";

const readingSection = `${projectClasses.section} [&>:not(h3)]:max-inline-192`;

const title = "บทเรียน Git และ Gitflow";
const intro = "ผมฝึกใช้ Git และการทำงานแบบ Gitflow ที่ CodeSmash โดยแบ่งงานลงในแต่ละสาขา พักงานที่ยังทำไม่เสร็จด้วย stash ตรวจโค้ดก่อนรวม และแก้ข้อขัดแย้งเมื่อต้องรวมงานของทีม";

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

const stashExample = [
  "git status",
  'git stash push -u -m "WIP: mobile blog layout"',
  "git switch develop",
  "git log -1 --oneline",
  "git switch feature/blog-mobile",
  "git stash list",
  'git stash show --stat -u "stash@{0}"',
  'git stash pop "stash@{0}"',
  "git status",
].join("\n");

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
      <section className={projectClasses.section} aria-labelledby="git-branches">
        <h3 id="git-branches" className={projectClasses.sectionTitle}>หน้าที่ของแต่ละสาขา</h3>
        <ol className={projectClasses.flow} role="list">
          {branches.map(({ name, description }, index) => (
            <li key={name} className={projectClasses.flowItem}>
              {index > 0 && <span className={projectClasses.flowArrow} aria-hidden="true">→</span>}
              <h4><code>{name}</code></h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <GitBranchGraph />
      </section>

      <section className={readingSection} aria-labelledby="git-example">
        <h3 id="git-example" className={projectClasses.sectionTitle}>ตัวอย่างประกอบการปรับหน้า Blog บนมือถือ</h3>
        <p className={projectClasses.sectionIntro}>ทำงานบนสาขา <code>feature/blog-mobile</code> ตั้งแต่เตรียมสาขาจนถึงส่งให้ทีมตรวจและรวมโค้ด</p>
        <ol className="grid grid-cols-1 gap-6 mbs-6 mbe-0 ps-6 [&_li]:marker:font-bold [&_li]:marker:text-(color:--accent) [&_p]:mbs-1.5 [&_p]:text-home-muted">
          {steps.map(({ title, description, commands }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
              <CodeBlock language="bash" source={commands.join("\n")} />
            </li>
          ))}
        </ol>
      </section>

      <section className={readingSection} aria-labelledby="git-stash">
        <h3 id="git-stash" className={projectClasses.sectionTitle}>พักงานชั่วคราวด้วย git stash</h3>
        <p className={projectClasses.sectionIntro}>
          ถ้ากำลังแก้ <code>blog.css</code> บน <code>feature/blog-mobile</code> แล้วต้องสลับไปดู commit ล่าสุดบน <code>develop</code> ให้ใช้ <code>git stash push</code> พักงานไว้ในเครื่องก่อนสร้าง commit ตัวเลือก <code>-u</code> เก็บไฟล์ใหม่ที่ Git ยังไม่ได้ติดตามด้วย และ <code>-m</code> ตั้งชื่อให้หาเจอง่ายเมื่อกลับมาทำต่อ
        </p>
        <CodeBlock language="bash" source={stashExample} />
        <p className={projectClasses.sectionIntro}>
          เมื่อกลับมาที่สาขาฟีเจอร์ ให้ใช้ <code>git stash list</code> ดูรายการและ <code>git stash show</code> ตรวจไฟล์ที่เก็บไว้ ในตัวอย่าง <code>{"stash@{0}"}</code> คือรายการล่าสุด ตรวจชื่อให้ตรงกับงานก่อนใช้ <code>git stash pop</code> ซึ่งนำการเปลี่ยนแปลงกลับมาและลบรายการเมื่อคืนงานสำเร็จ
        </p>
        <p className={projectClasses.sectionIntro}>
          หากต้องการเก็บรายการไว้ใช้ซ้ำ ให้ใช้ <code>git stash apply</code> แทน ถ้า <code>pop</code> เกิด conflict รายการจะยังอยู่ ให้ใช้ <code>git status</code> ดูไฟล์ที่ต้องแก้ แล้วค่อยใช้ <code>git stash drop</code> กับรายการนั้นหลังตรวจว่างานกลับมาครบแล้ว
        </p>
      </section>

      <section className={readingSection} aria-labelledby="git-conflict">
        <h3 id="git-conflict" className={projectClasses.sectionTitle}>ตัวอย่างการแก้ Merge Conflict</h3>
        <p className={projectClasses.sectionIntro}>
          ถ้าสาขาฟีเจอร์กับ develop แก้ระยะห่างของการ์ดในบรรทัดเดียวกัน ให้ใช้ <code>git status</code> ดูไฟล์ที่ขัดแย้งกัน แล้วเปิดดูการเปลี่ยนแปลงทั้งสองฝั่ง
        </p>
        <CodeBlock language="css" source={conflict} />
        <p className={projectClasses.sectionIntro}>
          คุยกับทีมและคงระยะ 24px บนเดสก์ท็อป โดยใช้ Media Query ลดเป็น 12px บนมือถือ เอาเครื่องหมายขัดแย้งออก แล้วทดสอบทั้งสองขนาดจอ จากนั้นใช้ <code>git add blog.css</code> เพื่อบันทึกว่าแก้ไฟล์แล้ว และใช้ <code>git merge --continue</code> เพื่อจบการรวมก่อนส่งงาน
        </p>
      </section>

    </PortfolioContextSection>
  );
}
