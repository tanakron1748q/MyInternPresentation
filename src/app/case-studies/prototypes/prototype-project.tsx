import { TechStack, type TechnologyGroup } from "@/components/project-tech-stack";
import { projectClasses } from "@/components/project-classes";
import { PrototypePlayer } from "./prototype-player";

const games = [
  {
    id: "cat-game",
    title: "Cat Game",
    shortTitle: "Cat Game",
    description: "ต้นแบบเกมจับจังหวะเปิดไฟโดยคอยสังเกตแมวที่ซ่อนในกล่อง",
    controls: "กดสวิตช์ค้างให้ไฟติด พอกล่องสั่นให้ปล่อยทันที",
  },
  {
    id: "candle",
    title: "Candle — Halloween Concept",
    shortTitle: "Candle",
    description: "ต่อยอดจากการเปิดสวิตช์มาเป็นการจุดเทียนรอบบ่อและหลบวิญญาณตลอด 7 ด่าน",
    controls: "ลากเปลวไฟไปที่เทียน กดค้างจนติด แล้วปล่อยเมื่อเห็นสัญญาณเตือน",
  },
  {
    id: "the-well-remembers",
    title: "The Well Remembers",
    shortTitle: "The Well Remembers",
    description: "การจุดเทียนกลายเป็นเกมสยองขวัญ 3D ที่ต้องเดินสำรวจรอบบ่อและหลบผีที่ไล่ตาม",
    controls: "ใช้ WASD ปุ่มลูกศร หรือลากบนจอสัมผัส เดินเข้าใกล้เทียนแล้วรอให้ไฟติด",
  },
];

const technologies: TechnologyGroup[] = [
  {
    category: "frontend",
    items: [
      { name: "HTML5 Canvas", icon: "html5" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
  {
    category: "ai",
    items: [{ name: "GLM", icon: "zai", details: "5.3 · Chat" }],
  },
];

export function PrototypeProject() {
  return (
    <article id="game-prototypes" className={projectClasses.project} aria-labelledby="game-prototypes-title">
      <header className="pbs-[clamp(2.75rem,5vw,5rem)] pbe-6.5" data-project-intro>
        <h2 id="game-prototypes-title" className={projectClasses.heroTitle}>Game Prototypes</h2>
        <p className={projectClasses.sectionIntro}>
          จากเกมจับจังหวะเปิดสวิตช์ สู่เกมสยองขวัญที่ต้องเดินสำรวจและจุดเทียนรอบบ่อ
        </p>
      </header>

      <PrototypePlayer games={games} />

      <TechStack id="prototypes-tech-stack" groups={technologies} headingLevel={3} />
    </article>
  );
}
