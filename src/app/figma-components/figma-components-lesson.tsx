import Image from "next/image";
import { PortfolioContextSection } from "@/components/portfolio-context-section";
import { projectClasses } from "@/components/project-classes";
import {
  AutoLayoutPlayground,
  ButtonPlayground,
  InputPlayground,
  ProductPlayground,
} from "./component-playgrounds";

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
  const { id, width, height, alt, caption } = exercise;
  const src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/lessons/figma/${id}.webp`;

  return (
    <figure className={`${projectClasses.projectScreenshot} mbs-5`}>
      <Image src={src} width={width} height={height} alt={alt} unoptimized />
      <figcaption className="text-[0.8125rem]">{caption}</figcaption>
    </figure>
  );
}

export function FigmaComponentsLesson() {
  const { button, input, product, layout } = exercises;

  return (
    <PortfolioContextSection id="figma-components" title={title} intro={intro}>

      <section id={button.id} className={projectClasses.section} aria-labelledby="button-title" tabIndex={-1}>
        <h3 id="button-title" className={projectClasses.sectionTitle}>{button.title}</h3>
        <p className={projectClasses.sectionIntro}>
          ใช้ Variants เลือกประเภท ขนาด และสถานะของปุ่ม เช่น Primary ขนาด Medium ในสถานะ Loading ใช้ Text Property แก้ข้อความ ใช้ Boolean Property เปิดหรือปิดไอคอนซ้ายและขวา แล้วใช้ Instance Swap เลือกไอคอนที่เหมาะกับแต่ละปุ่ม
        </p>
        <ExerciseFigure exercise={button} />
        <ButtonPlayground />
      </section>

      <section id={input.id} className={projectClasses.section} aria-labelledby="input-title" tabIndex={-1}>
        <h3 id="input-title" className={projectClasses.sectionTitle}>{input.title}</h3>
        <p className={projectClasses.sectionIntro}>
          ซ้อน Label, Helper Text และ Error Message ไว้ใน Input Field แล้วเปิดให้แสดงหรือซ่อนแต่ละส่วนด้วย Boolean Property ช่องปกติอาจแสดงคำแนะนำ ส่วนช่องที่กรอกผิดใช้ Variant สถานะ Error และเปิดข้อความแจ้งข้อผิดพลาด
        </p>
        <ExerciseFigure exercise={input} />
        <InputPlayground />
      </section>

      <section id={product.id} className={projectClasses.section} aria-labelledby="product-title" tabIndex={-1}>
        <h3 id="product-title" className={projectClasses.sectionTitle}>{product.title}</h3>
        <p className={projectClasses.sectionIntro}>
          ให้ Product Card เป็น Component หลัก แล้วนำ Badge, Rating และปุ่ม Add to Cart มาใส่เป็น instance ย่อย แต่ละชิ้นแก้ที่ Component ต้นทางได้ และนำไปประกอบการ์ดสินค้าแบบอื่นต่อได้
        </p>
        <ExerciseFigure exercise={product} />
        <ProductPlayground />
        <div className={projectClasses.cmsDetails}>
          <div>
            <h4>Variants</h4>
            <p>เลือกเลย์เอาต์ Normal, Compact, Horizontal หรือ Featured สลับสถานะ Default, Hover, Selected และ Disabled แล้วลองทั้งธีม Light และ Dark รวมถึงตัวอย่าง Skeleton Loading, Empty Product และ Out of Stock</p>
          </div>
          <div>
            <h4>Component Properties</h4>
            <p>แก้ชื่อ ราคา ราคาก่อนลด เปอร์เซ็นต์ส่วนลด คะแนน และจำนวนรีวิว จากนั้นลองซ่อนองค์ประกอบทีละส่วน หรือสลับรูปสินค้าระหว่างแนวตั้ง 4:5 กับแนวนอน 16:9</p>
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
          ลองสลับ Hug Contents, Fill Container และ Fixed Width แล้วปรับความกว้างเฟรม ข้อความ Padding และ Gap เพื่อดูว่าองค์ประกอบจัดวางใหม่อย่างไร
        </p>
        <ExerciseFigure exercise={layout} />
        <AutoLayoutPlayground />
        <div className={projectClasses.cmsDetails}>
          <div>
            <h4>Navigation Bar</h4>
            <p>ใช้ Space Between จัดระยะระหว่างโลโก้ เมนู และช่องค้นหา เฟรมเดสก์ท็อปแสดงเมนูครบตั้งแต่ 1,200 พิกเซล แท็บเล็ตลดจำนวนรายการตั้งแต่ 768 พิกเซล และมือถือเปิดเมนูผ่านปุ่ม Hamburger</p>
          </div>
          <div>
            <h4>User Profile Card</h4>
            <p>ลองเปลี่ยนรูปโปรไฟล์ เพิ่มความยาวชื่อหรือตำแหน่ง ซ่อน Location หรือปุ่ม Message และเปิด Tags เพื่อดูการขึ้นบรรทัดเมื่อพื้นที่แคบลง</p>
          </div>
          <div>
            <h4>Pricing Card</h4>
            <p>ปรับราคาและจำนวนฟีเจอร์ได้ 2–10 ข้อ เปิด Compare Plans เพื่อดูการ์ดสูงเท่ากันและปุ่มอยู่ท้ายการ์ดแม้เนื้อหายาวต่างกัน</p>
          </div>
          <div>
            <h4>Notification List</h4>
            <p>แก้ข้อความและเวลาในแถวแรก ลองซ่อน Avatar หรือ Badge และสลับ Online กับ Read / Unread เพื่อดูว่ารายการจัดวางใหม่อย่างไร</p>
          </div>
        </div>
      </section>

    </PortfolioContextSection>
  );
}
