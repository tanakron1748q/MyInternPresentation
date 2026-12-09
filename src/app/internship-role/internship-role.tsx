import { PortfolioContextSection } from "@/components/portfolio-context-section";
import { projectClasses } from "@/components/project-classes";

const title = "ตำแหน่งและหน้าที่ฝึกงาน";
const role = "ฝึกงานด้านพัฒนาซอฟต์แวร์ (Software Development)";

const responsibilities = [
  {
    title: "วิเคราะห์โจทย์และวางแผน",
    description: "วิเคราะห์ความต้องการ กำหนดขอบเขต เลือกเทคโนโลยี และวางแผนแบ่งงานกับทีม",
  },
  {
    title: "ออกแบบ UI/UX",
    description: "ออกแบบ User Flow และหน้าจอด้วย Figma พัฒนาส่วนติดต่อผู้ใช้สำหรับเว็บและเกม แล้วปรับตามข้อเสนอแนะ",
  },
  {
    title: "พัฒนาเว็บไซต์ เว็บแอป และระบบภายใน",
    description: "มีส่วนร่วมทั้ง Frontend และ Backend พัฒนาฟีเจอร์ เชื่อม API และฐานข้อมูล รวมถึงเชื่อมต่อบริการภายนอก",
  },
  {
    title: "พัฒนาเกมและระบบ AI",
    description: "ออกแบบและพัฒนา Gameplay รวมถึงระบบตรวจการชน แอนิเมชัน และบอต AI สำหรับเกม",
  },
  {
    title: "ทดสอบและแก้ปัญหา",
    description: "ทดสอบการทำงานของฟีเจอร์ วิเคราะห์และแก้ข้อผิดพลาด แล้วปรับประสิทธิภาพและประสบการณ์ใช้งาน",
  },
  {
    title: "จัดการโค้ดและทำงานร่วมกับทีม",
    description: "ใช้ Git และ GitHub จัดการโค้ด แบ่งงานตาม Branch และ Gitflow รวมถึงตรวจโค้ดและติดตามงานร่วมกัน",
  },
];

export function InternshipRole() {
  return (
    <PortfolioContextSection id="internship-role" title={title} intro={role}>
      <section className={projectClasses.section} aria-labelledby="responsibilities-title">
        <h3 id="responsibilities-title" className={projectClasses.sectionTitle}>งานที่มีส่วนร่วม</h3>
        <p className={projectClasses.sectionIntro}>
          ที่ CodeSmash ผมมีส่วนร่วมตั้งแต่วิเคราะห์โจทย์ก่อนเริ่มพัฒนา ไปจนถึงทดสอบและปรับปรุงซอฟต์แวร์ร่วมกับทีม
        </p>
        <div className={projectClasses.cmsDetails}>
          {responsibilities.map(({ title, description }) => (
            <div key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </PortfolioContextSection>
  );
}
