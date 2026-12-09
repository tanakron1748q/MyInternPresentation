import Image from "next/image";

const logo = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/codesmash/company-helmet-3d.webp`;

const services = [
  {
    title: "การเปลี่ยนผ่านสู่ดิจิทัล",
    description: "ปรับกระบวนการทำงานด้วยเทคโนโลยีเพื่อเพิ่มประสิทธิภาพของธุรกิจ",
    icon: "m12 2 10 6-10 6L2 8l10-6ZM2 12l10 6 10-6M2 16l10 6 10-6",
  },
  {
    title: "การวางแผนสื่อ",
    description: "วางแผนการสื่อสารและเลือกช่องทางดิจิทัลให้เข้าถึงกลุ่มเป้าหมาย",
    icon: "M3 9h3c3 0 6-1.5 9-4v14c-3-2.5-6-4-9-4H3a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Zm2 6 1.4 5.1a1.5 1.5 0 0 0 2.9-.8L8 15m11-7 2-2m-2 10 2 2m-2-6h3",
  },
  {
    title: "ระบบจัดการธุรกิจ",
    description: "พัฒนาซอฟต์แวร์สำหรับงานบริหารจัดการให้เหมาะกับวิธีทำงานขององค์กร",
    icon: "M3 3h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm9 16v4m-4 0h8M7 14v-3m5 3V8m5 6V6",
  },
  {
    title: "การออกแบบเว็บไซต์และแอป",
    description: "ออกแบบและพัฒนาเว็บไซต์และแอปพลิเคชันตามความต้องการของผู้ใช้และธุรกิจ",
    icon: "M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM2 8h20M5 5.5h.01m3 0h.01m1 6L6.5 14l2.5 2.5m6-5 2.5 2.5-2.5 2.5m-2-6-2 7",
  },
  {
    title: "เกมและ Gamification",
    description: "พัฒนาเกมและนำกลไกของเกมมาใช้ในกิจกรรมเพื่อสร้างการมีส่วนร่วม",
    icon: "M8 6h8a5 5 0 0 1 4.8 3.7l1.7 6a2.6 2.6 0 0 1-4.3 2.7L15 15H9l-3.2 3.4a2.6 2.6 0 0 1-4.3-2.7l1.7-6A5 5 0 0 1 8 6Zm-1 3v4m-2-2h4m6 .5h.01m4 0h.01m-2-2h.01m0 4h.01",
  },
  {
    title: "สื่อ Interactive",
    description: "สร้างสื่อที่ตอบสนองต่อการโต้ตอบของผู้ใช้ เช่น จอสัมผัสสำหรับนำเสนอข้อมูล",
    icon: "M3 11a8 8 0 1 1 15.8-2M6 10a5 5 0 0 1 9.7-1M9 16V9a1.5 1.5 0 0 1 3 0v5a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v2a5 5 0 0 1-5 5h-3a4 4 0 0 1-3.1-1.5l-4-4.8a1.5 1.5 0 0 1 2.2-2l.9 1.3Z",
  },
];

export function CompanyProfile() {
  return (
    <section id="about-codesmash" className="group/company border-bs border-home-line py-[clamp(1.5rem,3vw,2.5rem)] focus-visible:outline-none!" aria-labelledby="company-title" tabIndex={-1}>
      <div className="grid overflow-hidden rounded-[1.375rem] border border-[#e0d4d1] bg-white shadow-[0_12px_30px_rgb(69_30_22/8%)] min-[58rem]:grid-cols-[minmax(15rem,0.8fr)_minmax(0,2fr)]">
        <header className="relative isolate overflow-hidden border-be border-[#eee0dd] bg-linear-to-br from-[#fcecea] to-[#fff7f6] p-[clamp(1.25rem,3vw,2.25rem)] min-[58rem]:border-be-0 min-[58rem]:border-e min-[58rem]:pt-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 overflow-hidden">
            <div className="absolute -bottom-20 -left-28 h-36 w-[145%] rotate-[22deg] rounded-[50%] bg-[#f8bcb5]/25" />
            <div className="absolute -right-24 -bottom-21 h-36 w-[155%] rotate-[-16deg] rounded-[50%] bg-[#f8bcb5]/15" />
          </div>
          <div className="flex items-center gap-4 min-[58rem]:block">
            <Image className="block size-16 shrink-0 rounded-xl border border-[#f0e3e1] bg-white p-1.5 object-contain shadow-[0_6px_16px_rgb(69_30_22/10%)] min-[58rem]:mb-6 min-[58rem]:size-28 min-[58rem]:rounded-2xl" src={logo} alt="" width={112} height={112} unoptimized />
            <h2 id="company-title" className="w-fit text-[clamp(1.25rem,1rem+0.85vw,1.625rem)] tracking-[-0.02em] group-focus-visible/company:outline-2 group-focus-visible/company:outline-offset-4 group-focus-visible/company:outline-(--primary)">บริษัท โค้ดสแมช จำกัด</h2>
          </div>
          <div className="my-4 h-0.75 w-11 rounded-full bg-(--primary) min-[58rem]:my-5" />
          <p className="max-w-112 text-portfolio-small text-home-muted">
            ให้คำปรึกษาด้านไอทีและพัฒนาโซลูชันดิจิทัล เพื่อช่วยธุรกิจนำเทคโนโลยีมาใช้ในการทำงานและเติบโต
          </p>
          <a className="mbs-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-[#b92424] to-[#9e1c1c] px-4 py-2 text-portfolio-small font-bold text-white! no-underline shadow-[0_5px_14px_rgb(149_35_23/14%)] hover:from-[#ab2020] hover:to-[#841818] min-[58rem]:mbs-7" href="https://www.codesmash.co.th/th">
            เว็บไซต์ CodeSmash
            <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 4h7v7m0-7-9 9m8 0v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6" />
            </svg>
          </a>
        </header>

        <section className="min-w-0 p-[clamp(1.25rem,3vw,2.5rem)]" aria-labelledby="company-services-title">
          <h3 id="company-services-title" className="border-be border-[#e5dbd8] pbe-4 text-portfolio-heading tracking-[-0.025em] min-[58rem]:pbe-5">บริการหลักของบริษัท</h3>
          <ul className="relative m-0 mbs-2 grid list-none gap-x-[clamp(1.25rem,4vw,3rem)] p-0 min-[43rem]:grid-cols-2 min-[43rem]:before:absolute min-[43rem]:before:inset-y-3 min-[43rem]:before:left-1/2 min-[43rem]:before:border-s min-[43rem]:before:border-[#efe7e5]" role="list">
            {services.map(({ title, description, icon }) => (
              <li key={title} className="flex min-w-0 items-start gap-[clamp(0.75rem,1.5vw,1.15rem)] border-bs border-[#efe7e5] py-4 first:border-bs-0 min-[43rem]:nth-2:border-bs-0 min-[58rem]:py-6">
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#fcf0ed] text-[#ae1f1f] min-[58rem]:size-[3.625rem] min-[58rem]:rounded-2xl">
                  <svg aria-hidden="true" className="size-6 min-[58rem]:size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icon} />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h4 className="text-[clamp(1.0625rem,0.95rem+0.55vw,1.375rem)] tracking-[-0.015em]">{title}</h4>
                  <p className="mbs-1 text-portfolio-small leading-relaxed text-home-muted">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
