import type { Metadata } from "next";
import Link from "next/link";
import { PortfolioNavbar } from "@/components/portfolio-navbar";
import projectStyles from "@/components/project-page.module.css";
import styles from "./company.module.css";

const title = "รู้จักบริษัท CodeSmash";
const description = "บริษัท โค้ดสแมช จำกัด ให้คำปรึกษาด้านไอทีและพัฒนาโซลูชันดิจิทัล เพื่อช่วยธุรกิจนำเทคโนโลยีมาใช้ในการทำงานและเติบโต";

export const metadata: Metadata = { title, description };

const services = [
  { title: "การเปลี่ยนผ่านสู่ดิจิทัล", description: "ปรับกระบวนการทำงานด้วยเทคโนโลยีเพื่อเพิ่มประสิทธิภาพของธุรกิจ" },
  { title: "การวางแผนสื่อ", description: "วางแผนการสื่อสารและเลือกช่องทางดิจิทัลให้เข้าถึงกลุ่มเป้าหมาย" },
  { title: "ระบบจัดการธุรกิจ", description: "พัฒนาซอฟต์แวร์สำหรับงานบริหารจัดการให้เหมาะกับวิธีทำงานขององค์กร" },
  { title: "การออกแบบเว็บไซต์และแอป", description: "ออกแบบและพัฒนาเว็บไซต์และแอปพลิเคชันตามความต้องการของผู้ใช้และธุรกิจ" },
  { title: "เกมและ Gamification", description: "พัฒนาเกมและนำกลไกของเกมมาใช้ในกิจกรรมเพื่อสร้างการมีส่วนร่วม" },
  { title: "สื่อ Interactive", description: "สร้างสื่อที่ตอบสนองต่อการโต้ตอบของผู้ใช้ เช่น จอสัมผัสสำหรับนำเสนอข้อมูล" },
];

export default function CompanyPage() {
  return (
    <>
      <PortfolioNavbar currentContext="/company/" />
      <main className={projectStyles.page}>
        <div className={projectStyles.container}>
          <header className={styles.intro} data-page-intro>
            <h1 className={projectStyles.heroTitle}>{title}</h1>
            <p>{description}</p>
          </header>

          <section className={projectStyles.section} aria-labelledby="services-title">
            <h2 id="services-title">บริการหลักของบริษัท</h2>
            <ul className={styles.services} role="list">
              {services.map((service) => (
                <li key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </li>
              ))}
            </ul>
            <a className={projectStyles.heroLink} href="https://www.codesmash.co.th/th">
              ข้อมูลอ้างอิงจากเว็บไซต์ CodeSmash
            </a>
          </section>

          <footer className={projectStyles.footer}>
            <Link href="/#codesmash">ดูโปรเจกต์ต้นแบบเว็บไซต์องค์กร</Link>
          </footer>
        </div>
      </main>
    </>
  );
}
