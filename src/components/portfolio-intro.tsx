import Image from "next/image";

const portrait = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/portfolio/tanakorn-portrait.jpg`;

export function PortfolioIntro() {
  return (
    <section
      id="portfolio-intro"
      aria-labelledby="portfolio-title"
      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-12 gap-y-5 py-[clamp(2rem,5vw,4.5rem)] portfolio-mobile:grid-cols-1"
      data-page-intro
    >
      <div>
        <p className="mbe-1 font-semibold text-(--accent)">สวัสดีครับ ผม</p>
        <h1 id="portfolio-title" className="text-[clamp(2.125rem,1.5rem+3vw,4.25rem)] leading-[1.18] tracking-[-0.035em]">
          ธนกร ปัญจสุนทร
        </h1>
        <p className="mbs-3 text-(length:--text-lead) font-bold">Software Development Intern · CodeSmash</p>
        <p className="mbs-1.5 text-home-muted">รวมงานเว็บ เกม และแอปที่ผมพัฒนาระหว่างฝึกงาน</p>
        <div className="mbs-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-portfolio-small font-semibold">
          <a className="inline-flex min-h-11 items-center gap-2 rounded-portfolio-control bg-(--primary) px-4 text-white! no-underline hover:bg-(--accent)" href="#project-index">
            ดูโปรเจกต์ <span aria-hidden="true">↓</span>
          </a>
          <a className="inline-flex min-h-11 items-center" href="#about-codesmash">รู้จัก CodeSmash</a>
        </div>
      </div>
      <Image
        src={portrait}
        alt="ภาพถ่ายของธนกร ปัญจสุนทร"
        width={400}
        height={400}
        loading="eager"
        fetchPriority="high"
        unoptimized
        className="block size-[clamp(11rem,23vw,18rem)] rounded-lg border border-home-line object-cover portfolio-mobile:size-32"
      />
    </section>
  );
}
