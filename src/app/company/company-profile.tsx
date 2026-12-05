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
      <div className="grid rounded-xl border border-home-line min-[55rem]:grid-cols-[minmax(14rem,0.83fr)_minmax(0,2fr)]">
        <header className="rounded-t-xl border-be border-home-line bg-(--accent-wash) p-[clamp(1rem,2.5vw,2rem)] min-[55rem]:rounded-tr-none min-[55rem]:rounded-bl-xl min-[55rem]:border-be-0 min-[55rem]:border-e">
          <div className="flex items-center gap-3 min-[55rem]:block">
            <Image className="block size-14 shrink-0 rounded-portfolio-control bg-white p-1 object-contain min-[55rem]:mb-4 min-[55rem]:size-[4.5rem]" src={logo} alt="" width={72} height={72} unoptimized />
            <h2 id="company-title" className="text-(length:--text-lead) tracking-[-0.015em]">บริษัท โค้ดสแมช จำกัด</h2>
          </div>
          <p className="mbs-3 max-w-112 text-portfolio-small text-home-muted">
            ให้คำปรึกษาด้านไอทีและพัฒนาโซลูชันดิจิทัล เพื่อช่วยธุรกิจนำเทคโนโลยีมาใช้ในการทำงานและเติบโต
          </p>
          <a className="mbs-2 inline-flex min-h-11 items-center text-portfolio-small font-semibold hover:decoration-2" href="https://www.codesmash.co.th/th">เว็บไซต์ CodeSmash</a>
        </header>

        <section className="min-w-0 p-[clamp(1rem,2.5vw,2rem)]" aria-labelledby="company-services-title">
          <h3 id="company-services-title" className="mbe-3 text-(length:--text-lead)">บริการหลักของบริษัท</h3>
          <ul className="m-0 grid list-none gap-x-7 p-0 min-[40rem]:grid-cols-2" role="list">
            {services.map(({ title, description }) => (
              <li key={title} className="min-w-0 border-bs border-home-line py-3 last:pb-0 min-[40rem]:nth-last-2:pb-0">
                <h4 className="text-(length:--text-body)">{title}</h4>
                <p className="mbs-1 text-portfolio-small text-home-muted">{description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
