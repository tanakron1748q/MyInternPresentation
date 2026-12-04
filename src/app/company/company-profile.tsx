import Image from "next/image";
import styles from "./company.module.css";

const logo = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/codesmash/company-helmet-3d.webp`;

const services = [
  { title: "การเปลี่ยนผ่านสู่ดิจิทัล", description: "ปรับกระบวนการทำงานด้วยเทคโนโลยีเพื่อเพิ่มประสิทธิภาพของธุรกิจ" },
  { title: "การวางแผนสื่อ", description: "วางแผนการสื่อสารและเลือกช่องทางดิจิทัลให้เข้าถึงกลุ่มเป้าหมาย" },
  { title: "ระบบจัดการธุรกิจ", description: "พัฒนาซอฟต์แวร์สำหรับงานบริหารจัดการให้เหมาะกับวิธีทำงานขององค์กร" },
  { title: "การออกแบบเว็บไซต์และแอป", description: "ออกแบบและพัฒนาเว็บไซต์และแอปพลิเคชันตามความต้องการของผู้ใช้และธุรกิจ" },
  { title: "เกมและ Gamification", description: "พัฒนาเกมและนำกลไกของเกมมาใช้ในกิจกรรมเพื่อสร้างการมีส่วนร่วม" },
  { title: "สื่อ Interactive", description: "สร้างสื่อที่ตอบสนองต่อการโต้ตอบของผู้ใช้ เช่น จอสัมผัสสำหรับนำเสนอข้อมูล" },
];

export function CompanyProfile() {
  return (
    <section id="about-codesmash" className={styles.profile} aria-labelledby="company-title" tabIndex={-1}>
      <header className={styles.intro} data-page-intro>
        <div>
          <h1 id="company-title" className={styles.title}>
            รู้จักบริษัท <span>CodeSmash</span>
          </h1>
          <p className={styles.name}>บริษัท โค้ดสแมช จำกัด</p>
          <p className={styles.description}>
            ให้คำปรึกษาด้านไอทีและพัฒนาโซลูชันดิจิทัล เพื่อช่วยธุรกิจนำเทคโนโลยีมาใช้ในการทำงานและเติบโต
          </p>
          <div className={styles.links}>
            <a className={styles.projectLink} href="#codesmash">
              ดูโปรเจกต์ฝึกงาน <span aria-hidden="true">↓</span>
            </a>
            <a href="https://www.codesmash.co.th/th">เว็บไซต์ CodeSmash</a>
          </div>
        </div>
        <div className={styles.logoPanel}>
          <Image src={logo} alt="โลโก้หมวกสามมิติของ CodeSmash" width={1200} height={1200} unoptimized />
        </div>
      </header>

      <section className={styles.catalog} aria-labelledby="services-title">
        <h2 id="services-title">บริการหลักของบริษัท</h2>
        <ul className={styles.services} role="list">
          {services.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
