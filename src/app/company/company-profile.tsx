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
    <section id="about-codesmash" className="pbs-[clamp(2rem,5.5vw,5rem)] pbe-[clamp(2.75rem,5vw,4.25rem)]" aria-labelledby="company-title" tabIndex={-1}>
      <header className="grid grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] items-center gap-[clamp(2rem,6vw,5rem)] portfolio-mobile:grid-cols-1 portfolio-mobile:gap-6" data-page-intro>
        <div>
          <h1 id="company-title" className="text-[clamp(2.125rem,1.65rem+2.5vw,4rem)] leading-[1.17] tracking-[-0.035em]">
            รู้จักบริษัท <span className="block">CodeSmash</span>
          </h1>
          <p className="mbs-4.5 text-(length:--text-lead) font-bold">บริษัท โค้ดสแมช จำกัด</p>
          <p className="mbs-1.5 max-inline-112 text-home-muted">
            ให้คำปรึกษาด้านไอทีและพัฒนาโซลูชันดิจิทัล เพื่อช่วยธุรกิจนำเทคโนโลยีมาใช้ในการทำงานและเติบโต
          </p>
          <div className="mbs-5.5 flex flex-wrap items-center gap-x-4.5 gap-y-2 text-portfolio-small font-semibold [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
            <a className="gap-[0.65rem] rounded-sm bg-(--primary) px-[0.9rem] text-white! no-underline hover:bg-(--accent)" href="#codesmash">
              ดูโปรเจกต์ฝึกงาน <span aria-hidden="true">↓</span>
            </a>
            <a href="https://www.codesmash.co.th/th">เว็บไซต์ CodeSmash</a>
          </div>
        </div>
        <div className="grid min-h-full place-items-center rounded-lg border border-home-line bg-(--home-wash) p-1">
          <Image className="block h-auto w-[min(100%,20.5rem)] portfolio-mobile:w-[min(100%,14rem)]" src={logo} alt="โลโก้หมวกสามมิติของ CodeSmash" width={1200} height={1200} unoptimized />
        </div>
      </header>

      <section className="mbs-[clamp(2rem,4vw,3.5rem)]" aria-labelledby="services-title">
        <h2 id="services-title" className="text-(length:--text-section)">บริการหลักของบริษัท</h2>
        <ul className="mt-3.5 mb-0 grid list-none grid-cols-3 gap-px overflow-hidden rounded-lg border border-home-line bg-home-line p-0 portfolio-mobile:grid-cols-2 [@media(max-width:34rem)]:grid-cols-1" role="list">
          {services.map((service) => (
            <li key={service.title} className="bg-white px-[clamp(0.875rem,2vw,1.5rem)] py-4.5">
              <h3 className="text-(length:--text-body)">{service.title}</h3>
              <p className="mbs-1.5 text-portfolio-small text-home-muted">{service.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
