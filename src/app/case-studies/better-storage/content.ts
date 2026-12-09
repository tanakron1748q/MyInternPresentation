import type { TechnologyGroup } from "@/components/project-tech-stack";

export const betterStorage = {
  title: "Better Storage",
  subtitle: "คลังผลงาน AI สำหรับทีม CODESMASH",
  context: "ทีมต้องการเก็บภาพ วิดีโอ และ Prompt ไว้ด้วยกัน เพื่อค้นงานเก่าและนำวิธีสร้างภาพกลับมาใช้กับงานใหม่",
  role: "ผมเริ่มจากออกแบบต้นแบบ UI ใน Figma แล้วส่งให้ผู้ใช้ดูและให้ฟีดแบ็ก ผมนำฟีดแบ็กมาปรับหน้าจอจนแบบลงตัว แล้วจึงลงมือพัฒนาหน้าจัดการข้อมูล หน้าอัปโหลด คลังภาพ และระบบเข้าสู่ระบบ",
  repository: "https://github.com/cs-trainee-69/BetterImageStorage",
  workflow: [
    {
      title: "อัปโหลดพร้อมข้อมูลกำกับ",
      description: "เลือกภาพหลายไฟล์ กรอกชื่อ Prompt หมวดหมู่ และโมเดลแยกต่อภาพ แล้วตรวจทั้งชุดก่อนยืนยัน",
    },
    {
      title: "ค้นงานเก่าและใช้ Prompt ต่อ",
      description: "ค้นจากชื่อหรือกรองตามข้อมูลกำกับ เปิดรายละเอียดเพื่อคัดลอก Prompt และดูวิดีโอที่ผูกกับภาพต้นทาง",
    },
    {
      title: "จัดการไฟล์และสิทธิ์",
      description: "ย้ายภาพลงถังขยะเพื่อกู้คืนหรือลบถาวร ทีมเข้าสู่คลังด้วยบัญชี Google และผู้ดูแลเปิดดูประวัติการเข้าใช้ได้",
    },
  ],
  developmentSteps: [
    {
      id: "prototype",
      title: "ทำต้นแบบใน Figma และปรับตาม Feedback",
      description: "ช่วงแรกผมใช้ Codex เชื่อมกับ Figma ผ่าน MCP เพื่อช่วยร่างต้นแบบ UI และวางเส้นทางการใช้งาน หลังจากได้ร่างแรก ผมทำงานออกแบบที่เหลือใน Figma ด้วยตัวเองทั้งหมด ทั้งปรับหน้าจอทีละหน้าตามฟีดแบ็กของผู้ใช้และสร้าง Component สำหรับส่วนที่ใช้ซ้ำ",
    },
    {
      id: "design-handoff",
      title: "บันทึก Flow และภาพอ้างอิงจาก Figma",
      description: "ผมไล่เส้นทางตั้งแต่ค้นหาและเปิดรายละเอียดภาพ ไปจนถึงอัปโหลด จัดการข้อมูล และกู้คืนจากถังขยะ แล้วเก็บภาพหน้าจอกับ Component ไว้ใน repo สำหรับเปิดเทียบตอนพัฒนา",
      commit: "a557b59",
    },
    {
      id: "metadata",
      title: "วางโครงโปรเจกต์และทำหน้าจัดการข้อมูล",
      frontend: "ทำหน้าจัดการ Category และ Model สำหรับเพิ่ม เปลี่ยนชื่อ และลบรายการ",
      backend: "วาง ERD และตั้งโครงรันด้วย Docker ใช้ Prisma เชื่อม PostgreSQL เพื่อบันทึกข้อมูลและจัดการกรณีที่ภาพยังอ้างอิงหมวดหมู่หรือโมเดลเดิมอยู่",
      commit: "7292545",
    },
    {
      id: "upload",
      title: "ทำระบบอัปโหลดหลายภาพ",
      frontend: "ทำหน้าตรวจรูปและข้อมูลทีละไฟล์ พร้อมหน้าสรุปความครบถ้วนของทั้งชุดก่อนกดยืนยัน",
      backend: "ตรวจชนิดและเนื้อไฟล์ก่อนเก็บบน Cloudflare R2 แล้วบันทึกชุดภาพพร้อมผลของการอัปโหลดในธุรกรรมเดียว",
      commit: "8fa28ad",
    },
    {
      id: "library",
      title: "ต่อคลังภาพ รายละเอียด และ Motion",
      frontend: "เพิ่มการค้นหาและกรองภาพ ทำหน้าแก้ไขรายละเอียดและคัดลอก Prompt พร้อมตัวเล่นวิดีโอที่ผูกกับภาพ",
      backend: "รองรับการบันทึก Motion พร้อม Prompt และโมเดลของตัวเอง และติดตามสถานะการลบไฟล์เมื่อผู้ใช้ยืนยันลบภาพถาวร",
      commit: "f739abe",
    },
    {
      id: "access",
      title: "เพิ่ม Google Login และประวัติการเข้าใช้",
      frontend: "ทำหน้าเข้าสู่ระบบ ปุ่มออกจากระบบ และหน้าประวัติการเข้าใช้สำหรับผู้ดูแล",
      backend: "ใช้ Better Auth จัดการเซสชัน บันทึกเหตุการณ์เข้าใช้ และกำหนดสิทธิ์จากโดเมนบริษัทกับรายการอีเมลที่ได้รับอนุญาต",
      commit: "3f75baf",
    },
  ],
  problems: [
    {
      id: "upload-retry",
      title: "อัปโหลดสะดุดระหว่างบันทึกทั้งชุด",
      heading: "ลองใหม่โดยไม่สร้างรายการซ้ำ",
      problem: "ถ้าการเชื่อมต่อขาดหลังยืนยัน ผู้ใช้อาจยังไม่เห็นผลว่าเก็บภาพสำเร็จหรือยัง การส่งชุดเดิมใหม่จึงเสี่ยงสร้างรายการซ้ำ",
      approach: "ผมให้การยืนยันซ้ำอ้างอิงรหัสชุดเดิม และตรวจว่าข้อมูลตรงกับชุดที่ยืนยันไว้ก่อนคืนผลการบันทึก เก็บข้อมูลที่ผู้ใช้กรอกไว้ให้ลองต่อได้",
      outcome: "ผู้ใช้ยืนยันชุดเดิมซ้ำได้เมื่อผลครั้งแรกไม่ชัดเจน ระบบคืนผลของชุดที่บันทึกแล้วโดยไม่สร้างภาพซ้ำ",
      commit: "75c0522",
    },
    {
      id: "upload-return",
      title: "อัปโหลดเสร็จแล้วเห็นเฉพาะภาพชุดล่าสุด",
      heading: "กลับมาค้นงานเดิมในคลังได้ทันที",
      problem: "เมื่อบันทึกภาพเสร็จ หน้าแสดงผลถูกกรองให้เหลือเพียงภาพในชุดที่เพิ่งอัปโหลด ทำให้ภาพเดิมหายไปจากรายการที่ผู้ใช้กำลังดู",
      approach: "ผมปรับให้ Gallery โหลดรายการคลังตามปกติ และใช้ผลอัปโหลดแสดงข้อความยืนยัน",
      outcome: "เมื่อกลับจากหน้าอัปโหลด ภาพใหม่และภาพเดิมยังอยู่ในคลังเดียวกัน และผู้ใช้ค้นหาหรือกรองต่อได้ทันที",
      commit: "051af39",
    },
    {
      id: "email-exceptions",
      title: "บางคนในทีมต้องใช้บัญชี Google ส่วนตัว",
      heading: "ให้สิทธิ์เฉพาะอีเมลที่ระบุ",
      problem: "การอนุญาตเฉพาะโดเมนบริษัททำให้ผู้ใช้ที่ทีมต้องการให้เข้าถึงผ่านอีเมลส่วนตัวเข้าสู่ระบบไม่ได้",
      approach: "ผมเพิ่มรายการอีเมลที่ได้รับอนุญาตควบคู่กับโดเมนบริษัท และทดสอบทั้งบัญชีที่ตรงเงื่อนไขและบัญชีอื่น",
      outcome: "สมาชิกโดเมนบริษัทและบัญชีส่วนตัวที่ระบุเข้าคลังได้ตามนโยบายเดียวกัน",
      commit: "f9a81ca",
    },
  ],
  technologies: [
    {
      category: "frontend",
      items: [
        { name: "Next.js", icon: "nextdotjs" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Ant Design", icon: "antdesign" },
        { name: "Tailwind CSS", icon: "tailwindcss" },
      ],
    },
    {
      category: "backend",
      items: [
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Prisma", icon: "prisma" },
        { name: "Cloudflare R2", icon: "cloudflare" },
        { name: "Better Auth", icon: "betterauth" },
      ],
    },
    {
      category: "development",
      items: [
        { name: "Figma", icon: "figma" },
        { name: "Docker", icon: "docker" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
      ],
    },
    {
      category: "ai",
      items: [
        { name: "GPT-6-Sol", icon: "chatgpt", details: "Codex" },
        { name: "GPT-6.1-Sol", icon: "chatgpt", details: "Codex" },
        { name: "mattpocock", icon: "ai-skill", details: "Skill" },
        { name: "frontend-design", icon: "ai-skill", details: "Skill" },
        { name: "vercel-react-best-practices", icon: "ai-skill", details: "Skill" },
        { name: "web-design-guidelines", icon: "ai-skill", details: "Skill" },
        { name: "supabase-postgres-best-practices", icon: "ai-skill", details: "Skill" },
      ],
    },
  ] satisfies TechnologyGroup[],
};
