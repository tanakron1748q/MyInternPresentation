import Image from "next/image";
import { PortfolioContextSection } from "@/components/portfolio-context-section";
import { projectClasses } from "@/components/project-classes";

const title = "บทเรียน Nested Component บน Figma";
const intro = "โจทย์ฝึกสี่แบบพาจากการทำปุ่มและช่องกรอกที่ใช้ซ้ำได้ ไปสู่การประกอบ Product Card และจัดหน้าจอด้วย Auto Layout";

const exercises = {
  button: {
    id: "button-component",
    title: "Button Component",
    width: 1672,
    height: 941,
    alt: "ตัวอย่างปุ่มห้าประเภท สามขนาด และหกสถานะ พร้อมตัวเลือกข้อความและไอคอน",
    caption: "โจทย์ Button ให้สร้าง Component Set ชุดเดียวที่รองรับทั้งปุ่มเดี่ยว ปุ่มพร้อมไอคอน และปุ่มเต็มความกว้าง",
  },
  input: {
    id: "input-field-component",
    title: "Input Field Component",
    width: 1536,
    height: 1024,
    alt: "ตารางตัวอย่างช่องกรอกในสถานะต่าง ๆ และแผนภาพที่ประกอบ Label, Helper Text และ Error Message",
    caption: "โจทย์ Input Field แสดงตัวอย่างช่องกรอกอีเมล รหัสผ่าน ค้นหา และเบอร์โทรศัพท์จากชุดชิ้นส่วนเดียวกัน",
  },
  product: {
    id: "product-card",
    title: "Product Card",
    width: 1536,
    height: 1024,
    alt: "ตัวอย่างการ์ดสินค้าหลายรูปแบบพร้อมผังชั้นของ Badge, Rating และปุ่ม Add to Cart",
    caption: "โจทย์ Product Card แสดงการ์ดแนวตั้ง แนวนอน แบบกะทัดรัด และแบบแนะนำสินค้า พร้อมผังการซ้อน Component",
  },
  layout: {
    id: "auto-layout",
    title: "Auto Layout Master Challenge",
    width: 1536,
    height: 1024,
    alt: "โจทย์ Auto Layout สี่แบบสำหรับแถบนำทาง การ์ดโปรไฟล์ การ์ดราคา และรายการแจ้งเตือน",
    caption: "โจทย์ Auto Layout ให้ปรับขนาดเฟรม เปลี่ยนความยาวข้อความ และซ่อนหรือแสดงองค์ประกอบเพื่อทดสอบการจัดวาง",
  },
} as const;

type Exercise = (typeof exercises)[keyof typeof exercises];

function ExerciseFigure({ exercise }: { exercise: Exercise }) {
  const { id, title, width, height, alt, caption } = exercise;
  const src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/lessons/figma/${id}.webp`;

  return (
    <figure className={`${projectClasses.projectScreenshot} mbs-5`}>
      <Image src={src} width={width} height={height} alt={alt} unoptimized />
      <figcaption className="text-[0.8125rem]">
        {caption}{" "}
        <a className="inline-flex min-h-11 items-center font-semibold" href={src} aria-label={`เปิดภาพ ${title} ขนาดเต็ม`}>เปิดภาพขนาดเต็ม</a>
      </figcaption>
    </figure>
  );
}

export function FigmaComponentsLesson() {
  const { button, input, product, layout } = exercises;

  return (
    <PortfolioContextSection id="figma-components" title={title} intro={intro}>
      <nav aria-label="สารบัญโจทย์ Figma">
        <ul className="flex flex-wrap gap-x-5 -mbs-3 mbe-5 list-none p-0 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:font-semibold" role="list">
          {Object.values(exercises).map(({ id, title }) => (
            <li key={id}><a href={`#${id}`}>{title}</a></li>
          ))}
        </ul>
      </nav>

      <section id={button.id} className={projectClasses.section} aria-labelledby="button-title" tabIndex={-1}>
        <h3 id="button-title" className={projectClasses.sectionTitle}>{button.title}</h3>
        <p className={projectClasses.sectionIntro}>
          ใช้ Variants เลือกประเภท ขนาด และสถานะของปุ่ม เช่น Primary ขนาด Medium ในสถานะ Loading ใช้ Text Property แก้ข้อความ ใช้ Boolean Property เปิดหรือปิดไอคอนซ้ายและขวา แล้วใช้ Instance Swap เลือกไอคอนที่เหมาะกับแต่ละปุ่ม
        </p>
        <ExerciseFigure exercise={button} />
      </section>

      <section id={input.id} className={projectClasses.section} aria-labelledby="input-title" tabIndex={-1}>
        <h3 id="input-title" className={projectClasses.sectionTitle}>{input.title}</h3>
        <p className={projectClasses.sectionIntro}>
          ซ้อน Label, Helper Text และ Error Message ไว้ใน Input Field แล้วเปิดให้แสดงหรือซ่อนแต่ละส่วนด้วย Boolean Property ช่องปกติอาจแสดงคำแนะนำ ส่วนช่องที่กรอกผิดใช้ Variant สถานะ Error และเปิดข้อความแจ้งข้อผิดพลาด
        </p>
        <ExerciseFigure exercise={input} />
      </section>

      <section id={product.id} className={projectClasses.section} aria-labelledby="product-title" tabIndex={-1}>
        <h3 id="product-title" className={projectClasses.sectionTitle}>{product.title}</h3>
        <p className={projectClasses.sectionIntro}>
          ให้ Product Card เป็น Component หลัก แล้วนำ Badge, Rating และปุ่ม Add to Cart มาใส่เป็น instance ย่อย แต่ละชิ้นแก้ที่ Component ต้นทางได้ และนำไปประกอบการ์ดสินค้าแบบอื่นต่อได้
        </p>
        <ExerciseFigure exercise={product} />
        <div className={projectClasses.cmsDetails}>
          <div>
            <h4>Variants</h4>
            <p>เลือกเลย์เอาต์ Normal, Compact, Horizontal หรือ Featured รวมถึงสถานะของการ์ดและธีม Light หรือ Dark</p>
          </div>
          <div>
            <h4>Component Properties</h4>
            <p>เปิดให้แก้ชื่อสินค้าและเปิดหรือปิด Badge, Rating และปุ่ม Add to Cart จาก instance ของการ์ด</p>
          </div>
          <div>
            <h4>Instance Swap</h4>
            <p>ใช้พร็อพเพอร์ตีชนิดนี้สลับ Badge ย่อย เช่น เปลี่ยน New เป็น Sale หรือ Best Seller โดยใช้ตำแหน่งและเลย์เอาต์ของการ์ดเดิม</p>
          </div>
        </div>
      </section>

      <section id={layout.id} className={projectClasses.section} aria-labelledby="layout-title" tabIndex={-1}>
        <h3 id="layout-title" className={projectClasses.sectionTitle}>{layout.title}</h3>
        <p className={projectClasses.sectionIntro}>
          ใช้ Hug contents ให้กรอบปรับตามเนื้อหา ใช้ Fill container ให้ลูกใช้พื้นที่ที่เหลือ แล้วใช้ Padding และ Gap คุมระยะ เมื่อย่อเฟรมหรือเพิ่มข้อความ Auto Layout จะคำนวณตำแหน่งของชิ้นส่วนใหม่ตามค่าที่ตั้งไว้
        </p>
        <ExerciseFigure exercise={layout} />
        <div className={projectClasses.cmsDetails}>
          <div>
            <h4>Navigation Bar</h4>
            <p>ใช้ Auto Layout แนวนอนและ Space between กระจายโลโก้กับกลุ่มเมนู จัดให้ตัวอย่างบนมือถือแสดงปุ่มเมนูแทนรายการลิงก์เต็ม</p>
          </div>
          <div>
            <h4>User Profile Card</h4>
            <p>ให้การ์ดสูงตามชื่อและตำแหน่งที่ยาวขึ้น ใช้ Auto Layout ซ้อนเพื่อรักษาระยะเมื่อซ่อน Location หรือปุ่ม Message</p>
          </div>
          <div>
            <h4>Pricing Card</h4>
            <p>เรียงราคา รายการฟีเจอร์ และปุ่มในแนวตั้ง ให้พื้นที่รายการขยายตามจำนวนฟีเจอร์และเก็บปุ่มไว้ท้ายการ์ด</p>
          </div>
          <div>
            <h4>Notification List</h4>
            <p>ให้ข้อความใช้พื้นที่ที่เหลือและขึ้นบรรทัดใหม่ได้ วาง Avatar และ Badge ในแถวย่อยเพื่อให้ตำแหน่งสม่ำเสมอทั้งสถานะอ่านแล้วและยังไม่ได้อ่าน</p>
          </div>
        </div>
      </section>

      <section className={projectClasses.section} aria-labelledby="figma-sources">
        <h3 id="figma-sources" className={projectClasses.sectionTitle}>แหล่งอ้างอิง</h3>
        <p className={projectClasses.sectionIntro}>ภาพทั้งสี่เป็นโจทย์ฝึกที่ผมใช้อ้างอิงในบทเรียน</p>
        <ul>
          <li><a href="https://help.figma.com/hc/en-us/articles/39723486706455-Components-collection-Nesting-instances-fundamentals">Figma Learn · Nesting instances</a></li>
          <li><a href="https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties">Figma Learn · Component properties</a></li>
          <li><a href="https://help.figma.com/hc/en-us/articles/31351261703063-FD4B-Auto-layout-fundamentals">Figma Learn · Auto layout</a></li>
        </ul>
      </section>
    </PortfolioContextSection>
  );
}
