import { PayloadCodeBlock } from "./payload-code-block";
import styles from "./payload-example.module.css";

const formExample = `<form action="/portfolio" method="get">
  <label>ชื่อผลงาน <input name="q" type="search" /></label>
  <button type="submit">ค้นหา</button>
</form>`;

const restExample = `async function findProjects(q: string, cmsOrigin: string) {
  const url = new URL("/api/portfolio", cmsOrigin);
  const keyword = q.trim();

  if (keyword) {
    url.searchParams.set("where[title][contains]", keyword);
  }

  const response = await fetch(url);
  if (!response.ok) throw new Error("โหลดผลงานไม่สำเร็จ");

  const { docs } = await response.json();
  return docs;
}`;

const localExample = `import { getPayload } from "payload";
import config from "@payload-config";

async function findProjects(q: string) {
  const payload = await getPayload({ config });
  const keyword = q.trim();
  const { docs } = await payload.find({
    collection: "portfolio",
    where: keyword ? { title: { contains: keyword } } : undefined,
    overrideAccess: false,
  });

  return docs;
}`;

export function PayloadApiCode({ headingLevel }: { headingLevel: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const ExampleHeading = headingLevel === 2 ? "h3" : "h4";

  return (
    <section className={styles.codeExamples}>
      <Heading>ตัวอย่างโค้ดสำหรับฟอร์มค้นหา</Heading>
      <p>
        หน้า <code>/portfolio</code> อ่าน <code>q</code> จาก URL แล้วส่งให้ฟังก์ชันค้นหา
        ตัวอย่างสมมติให้ Collection ชื่อ <code>portfolio</code> และค้นจากฟิลด์ <code>title</code>
      </p>
      <PayloadCodeBlock source={formExample} filename="search-form.html" language="html" />
      <div className={styles.codeGrid}>
        <section>
          <ExampleHeading>REST API · เรียก endpoint ผ่าน HTTP</ExampleHeading>
          <p><code>cmsOrigin</code> คือที่อยู่เซิร์ฟเวอร์ Payload ของโปรเจกต์</p>
          <PayloadCodeBlock source={restExample} filename="rest.ts" language="typescript" />
        </section>
        <section>
          <ExampleHeading>Local API · เรียก Payload บนเซิร์ฟเวอร์</ExampleHeading>
          <p>ใช้ในโปรเจกต์ฝั่งเซิร์ฟเวอร์ที่เข้าถึง Payload config ได้</p>
          <PayloadCodeBlock source={localExample} filename="local.ts" language="typescript" />
        </section>
      </div>
      <p className={styles.sources}>
        <a href="https://payloadcms.com/docs/rest-api/overview">เอกสาร REST API</a>
        <a href="https://payloadcms.com/docs/local-api/overview">เอกสาร Local API</a>
      </p>
    </section>
  );
}
