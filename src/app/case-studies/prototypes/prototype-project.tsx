import { ProjectTechStack } from "@/components/project-tech-stack";
import page from "@/components/project-page.module.css";
import { PrototypePlayer } from "./prototype-player";
import styles from "./prototypes.module.css";

const games = [
  {
    id: "cat-game",
    title: "Cat Game",
    description: "ต้นแบบเกมจับจังหวะ กดสวิตช์ค้างจนไฟติด แล้วปล่อยทันทีเมื่อกล่องสั่นและขึ้นเครื่องหมายเตือนว่าแมวกำลังจะโผล่",
    controls: "คลิกหรือแตะค้างที่สวิตช์ แล้วปล่อยเพื่อปิดไฟ",
  },
  {
    id: "candle",
    title: "Candle — Halloween Concept",
    description: "นำจังหวะกดและปล่อยจาก Cat Game มาใช้กับการจุดเทียนรอบบ่อ หลบวิญญาณและจุดเทียนให้ครบทั้ง 7 ด่าน",
    controls: "ลากเปลวไฟจากแท่นไปยังเทียน กดค้างจนจุดติด แล้วปล่อยเมื่อเห็นสัญญาณเตือน",
  },
  {
    id: "the-well-remembers",
    title: "The Well Remembers",
    description: "ต่อยอดจากการจุดเทียนอยู่กับที่เป็นเกมสยองขวัญ 3D ที่เดินสำรวจได้อิสระ จุดเทียนรอบบ่อให้ครบและหลบผีที่ไล่ตาม",
    controls: "ใช้ WASD หรือปุ่มลูกศรเดิน บนจอสัมผัสให้ลากบนฉากเพื่อเคลื่อนที่",
  },
];

const technologies = [{
  title: "เกมบนเว็บ",
  items: [
    { name: "HTML5 Canvas", icon: "html5" },
    { name: "JavaScript", icon: "javascript" },
  ],
}];

export function PrototypeProject() {
  return (
    <article id="game-prototypes" className={page.project} aria-labelledby="game-prototypes-title">
      <header className={styles.intro}>
        <h2 id="game-prototypes-title" className={page.heroTitle}>Game Prototypes</h2>
        <p className={page.sectionIntro}>
          ผมทดลองกลไกจับจังหวะเปิดไฟใน Cat Game แล้วต่อยอดไปสู่การจุดเทียนและการเดินสำรวจในเกมสยองขวัญ
        </p>
      </header>

      {games.map(({ id, title, description, controls }) => (
        <section key={id} className={`${page.hero} ${styles.game}`} aria-labelledby={`${id}-title`}>
          <div className={styles.copy}>
            <h3 id={`${id}-title`}>{title}</h3>
            <p>{description}</p>
            <p className={styles.controls}>{controls}</p>
          </div>
          <PrototypePlayer id={id} title={title} />
        </section>
      ))}

      <ProjectTechStack id="prototypes-tech-stack" groups={technologies} headingLevel={3} />
    </article>
  );
}
