import { CodeBlock } from "@/components/code-block";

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
    <section className="col-span-full min-inline-0 border-bs border-[#dadada] pbs-4 [&_p]:mbs-1.5 [&_p]:text-[#555]">
      <Heading className="text-[clamp(1.25rem,1.1rem+0.4vw,1.4375rem)]">ตัวอย่างโค้ดสำหรับฟอร์มค้นหา</Heading>
      <p>
        หน้า <code>/portfolio</code> อ่าน <code>q</code> จาก URL แล้วส่งให้ฟังก์ชันค้นหา
        ตัวอย่างสมมติให้ Collection ชื่อ <code>portfolio</code> และค้นจากฟิลด์ <code>title</code>
      </p>
      <CodeBlock source={formExample} language="html" />
      <div className="my-4 grid grid-cols-1 gap-6">
        <section>
          <ExampleHeading>REST API · เรียก endpoint ผ่าน HTTP</ExampleHeading>
          <p><code>cmsOrigin</code> คือที่อยู่เซิร์ฟเวอร์ Payload ของโปรเจกต์</p>
          <CodeBlock source={restExample} language="typescript" />
        </section>
        <section>
          <ExampleHeading>Local API · เรียก Payload บนเซิร์ฟเวอร์</ExampleHeading>
          <p>ใช้ในโปรเจกต์ฝั่งเซิร์ฟเวอร์ที่เข้าถึง Payload config ได้</p>
          <CodeBlock source={localExample} language="typescript" />
        </section>
      </div>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-portfolio-small">
        <a href="https://payloadcms.com/docs/rest-api/overview">เอกสาร REST API</a>
        <a href="https://payloadcms.com/docs/local-api/overview">เอกสาร Local API</a>
      </p>
    </section>
  );
}
