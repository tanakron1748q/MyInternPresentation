import { projectClasses } from "@/components/project-classes";

const arrow = "absolute inset-bs-1/2 -inset-s-8 -translate-y-1/2 text-(color:--accent) portfolio-mobile:inset-s-1/2 portfolio-mobile:-inset-bs-8 portfolio-mobile:-translate-x-1/2 portfolio-mobile:translate-y-0 portfolio-mobile:rotate-90";

export function PortfolioDataFlow() {
  return (
    <figure aria-label="Flow การรับข้อมูลของหน้า Portfolio" className="mbs-5 max-inline-248">
      <ol role="list" className="m-0 grid list-none grid-cols-[1fr_1fr_1.2fr] items-center gap-10 p-0 portfolio-mobile:grid-cols-1 portfolio-mobile:gap-8">
        <li className={projectClasses.flowItem}>
          <strong>Payload CMS</strong>
          <p>Collection ผลงาน</p>
        </li>
        <li className={projectClasses.flowItem}>
          <span aria-hidden="true" className={arrow}>→</span>
          <strong>หน้า Portfolio ใน Next.js</strong>
          <p>ดึงข้อมูลผลงานและส่งให้ Component</p>
        </li>
        <li className={projectClasses.flowItem}>
          <span aria-hidden="true" className={arrow}>→</span>
          <strong>Component</strong>
          <ul role="list" className="m-0 mbs-2 list-none space-y-2 border-s border-(color:--accent) p-0 ps-3 text-portfolio-small">
            <li>
              <span className="font-semibold">การ์ดผลงาน</span>
              <p>ชื่อและรูปปก</p>
            </li>
            <li>
              <span className="font-semibold">ตัวกรอง</span>
              <p>หมวดหมู่</p>
            </li>
          </ul>
        </li>
      </ol>
    </figure>
  );
}
