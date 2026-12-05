import Image from "next/image";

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
    <section id="about-codesmash" className="border-bs border-home-line py-[clamp(1.5rem,3vw,2.5rem)]" aria-labelledby="company-title" tabIndex={-1}>
      <header className="flex flex-wrap items-start gap-x-6 gap-y-1">
        <div className="flex min-w-0 flex-auto items-center gap-4">
          <Image className="block size-14 shrink-0 rounded-portfolio-control bg-(--home-wash) p-1 object-contain" src={logo} alt="" width={56} height={56} unoptimized />
          <div>
            <h2 id="company-title" className="text-(length:--text-lead)">บริษัท โค้ดสแมช จำกัด</h2>
            <p className="mbs-1 text-portfolio-small text-home-muted">
              ให้คำปรึกษาด้านไอทีและพัฒนาโซลูชันดิจิทัล เพื่อช่วยธุรกิจนำเทคโนโลยีมาใช้ในการทำงานและเติบโต
            </p>
          </div>
        </div>
        <a className="inline-flex min-h-11 items-center text-portfolio-small font-semibold" href="https://www.codesmash.co.th/th">เว็บไซต์ CodeSmash</a>
      </header>

      <details className="group mbs-2 border-bs border-home-line">
        <summary className="flex min-h-11 w-fit cursor-pointer items-center gap-2 text-portfolio-small font-semibold hover:text-(--accent)">
          <span aria-hidden="true" className="w-3 text-(--accent)">
            <span className="group-open:hidden">+</span>
            <span className="hidden group-open:inline">−</span>
          </span>
          บริการหลักของบริษัท
        </summary>
        <ul className="mb-0 mt-2 grid list-none grid-cols-2 gap-x-8 gap-y-4 p-0 portfolio-mobile:grid-cols-1" role="list">
          {services.map((service) => (
            <li key={service.title}>
              <h3 className="text-(length:--text-body)">{service.title}</h3>
              <p className="mbs-1 text-portfolio-small text-home-muted">{service.description}</p>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
