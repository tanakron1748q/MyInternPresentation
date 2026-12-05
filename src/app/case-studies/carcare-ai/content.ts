import type { TechnologyGroup } from "@/components/project-tech-stack";

export const carCare = {
  title: "CarCare AI",
  subtitle: "แอปบันทึกประวัติดูแลรถและสแกนเอกสารภาษาไทย",
  context: "ทีมพัฒนาแอปสำหรับเก็บประวัติเข้าศูนย์ ติดตามรอบเช็กระยะ และเตือนวันหมดอายุของเอกสารจากข้อมูลที่เจ้าของรถยืนยัน",
  role: "ผมรับผิดชอบงานสแกนใน Flutter ตั้งแต่เชื่อมโมเดล OCR และแปลงผลอ่านเป็นข้อมูล ไปจนถึงออกแบบหน้าตรวจผลและทางเลือกเมื่อสแกนไม่สำเร็จ รวมถึงงานซิงก์ข้อมูลรถของสมาชิก",
  repository: "https://github.com/cs-trainee-69/CarCare-AI",
  workflow: [
    {
      title: "ถ่ายหรือเลือกรูป",
      description: "เปิดแท็บสแกนเพื่อถ่ายใบเสนอราคาค่าซ่อม ใบขับขี่ ป้ายทะเบียน ป้ายภาษี หรือเอกสาร พ.ร.บ.",
    },
    {
      title: "อ่านและแยกข้อมูล",
      description: "OpenThai อ่านข้อความจากภาพ แอปนำข้อความและตำแหน่งมาช่วยแยกประเภทเอกสารและเติมข้อมูลลงในช่องที่เกี่ยวข้อง",
    },
    {
      title: "ตรวจและยืนยัน",
      description: "ผู้ใช้แก้ค่าที่อ่านได้ก่อนบันทึก เช่น บันทึกรายการซ่อมเข้าประวัติรถ หรือบันทึกวันหมดอายุใบขับขี่ลงโปรไฟล์",
    },
  ],
  developmentSteps: [
    {
      id: "quotation-review",
      title: "เชื่อมผลสแกนใบเสนอราคากับประวัติรถ",
      frontend: "ทำหน้าตรวจรายการอะไหล่และค่าแรง ให้แก้ชื่อ จำนวน และราคา ก่อนยืนยันวันที่ เลขไมล์ และยอดรวม",
      backend: "เชื่อมข้อมูลใบเสนอราคาที่ผู้ใช้ตรวจแล้วเข้ากับประวัติของรถที่เลือก",
      source: "commit/2539eb7a80c2d66c95ae06fd56adb19249d17719",
    },
    {
      id: "on-device-ocr",
      title: "รัน OCR บนอุปกรณ์",
      frontend: "เชื่อมการถ่ายและเลือกรูปใน Flutter เข้ากับผลสแกนแบบเดียวกันทั้งแอปบนอุปกรณ์และ Chrome",
      backend: "บรรจุโมเดลตรวจจับและอ่านตัวอักษรของ OpenThai ในแอปให้ประมวลผลผ่าน ONNX บนอุปกรณ์ ส่วน Flutter Web เรียกบริการ OCR ที่รันบนเครื่องเดียวกัน",
      source: "commit/2a76bfcc6cdac427eb2b173dfaa0b321cbe4ad1a",
    },
    {
      id: "member-vehicle-sync",
      title: "ซิงก์ข้อมูลรถของสมาชิก",
      frontend: "แสดงสถานะการซิงก์ในหน้ารถของฉัน และให้ผู้ใช้เลือกวิธีจัดการเมื่อข้อมูลที่แก้แบบออฟไลน์ขัดกับข้อมูลที่ซิงก์มา",
      backend: "เชื่อมข้อมูลรถของสมาชิกกับ Cloud Firestore และคงข้อมูลในพื้นที่จัดเก็บของแอปเพื่อให้ใช้งานตอนออฟไลน์ได้",
      source: "commit/4207ea4c",
    },
    {
      id: "scan-recovery",
      title: "เพิ่มทางเลือกเมื่อยืนยันประเภทเอกสารไม่ได้",
      frontend: "เพิ่มเมนูกรอกข้อมูลเอง ถ่ายใหม่ หรือเลือกรูปอื่น โดยพากลับไปยังฟอร์มของเอกสารที่เลือก",
      backend: "ใช้กฎตรวจหลักฐานจากผล OCR ในทางเข้าอัตโนมัติ การเลือกประเภทเอง และการเปลี่ยนประเภทก่อนเปิดหน้าตรวจผล",
      source: "pull/89",
    },
  ],
  problems: [
    {
      id: "missing-table-cells",
      title: "ใบเสนอราคาอ่านชื่ออะไหล่หรือราคาไม่ครบ",
      heading: "อ่านซ้ำเฉพาะช่องที่ผล OCR ขาดหาย",
      problem: "OCR ส่งข้อความเป็นกล่องแยกกัน บางแถวเหลือราคาแต่ชื่อหรือจำนวนหาย และจุดทศนิยมที่ตกอาจทำให้ราคาอย่าง 825.00 ถูกอ่านเป็น 82500",
      approach: "ผมใช้หัวคอลัมน์กับตำแหน่งของแถวข้างเคียงช่วยหากรอบช่องที่หาย แล้วตัดเฉพาะช่องจากภาพเดิมให้อ่านซ้ำ เมื่อราคายังยืนยันไม่ได้จึงเว้นช่องให้ผู้ใช้กรอก",
      outcome: "ชุดทดสอบครอบคลุมทั้งการกู้ข้อมูลในช่องที่อ่านตก และการเว้นราคาไว้เมื่อผลอ่านซ้ำยังให้ตัวเลขที่น่าสงสัย",
      source: "commit/61291152",
    },
    {
      id: "ambiguous-expiry-dates",
      title: "OCR อ่านวันหมดอายุสลับระหว่างตัวเลขกับตัวอักษร",
      heading: "ใช้คำรอบวันที่ช่วยยืนยันค่าที่อ่านได้",
      problem: "วันที่อย่าง 20/01/2573 อาจกลายเป็น 2O/0I/2573 และเอกสารเดียวกันอาจมีวันที่ออกเอกสาร วันเกิด และวันหมดอายุอยู่ใกล้กัน",
      approach: "ผมใช้คำกำกับอย่าง «วันหมดอายุ» ช่วยเลือกตำแหน่ง แล้วแก้อักขระที่หน้าตาคล้ายกันเฉพาะส่วนที่อยู่ในรูปแบบวันที่",
      outcome: "ชุดทดสอบยืนยันว่าอ่านกรณีอักขระสลับได้ และเว้นช่องให้ผู้ใช้ตรวจเมื่อวันที่ภาษาไทยกับภาษาอังกฤษขัดกัน",
      source: "commit/f57575f11a975aead5f3e9f3795e4e6252a8765c",
    },
    {
      id: "wrong-document",
      title: "ใบเสร็จร้านกาแฟเปิดเข้าหน้าตรวจผลเอกสารได้",
      heading: "ตรวจหลักฐานตามประเภทก่อนเปิดผลสแกน",
      problem: "เมื่อเลือกประเภทเอง รูปที่อ่านได้บางคำอาจถูกส่งไปหน้าผลสแกนของใบขับขี่หรือใบเสนอราคาค่าซ่อม ทั้งที่ภาพเป็นเอกสารคนละประเภท",
      approach: "ผมให้ทุกทางเข้าใช้กฎตรวจหลักฐานเดียวกัน ใบขับขี่ใช้คำหรือรูปแบบเฉพาะของบัตร ส่วนใบเสนอราคาที่หัวเอกสารถูกตัดยังอ่านต่อได้เมื่อพบรายการซ่อมหรืออะไหล่พร้อมราคา",
      outcome: "ชุดทดสอบครอบคลุมการกรอกเอง ถ่ายใหม่ และเลือกรูปอื่น รวมถึงการเปิดผลใบเสนอราคาที่ถูกตัดขอบแต่มีหลักฐานเพียงพอ",
      source: "pull/89",
      additionalSource: "pull/88",
    },
  ],
  technologies: [
    {
      category: "frontend",
      items: [
        { name: "Flutter", icon: "flutter" },
        { name: "Dart", icon: "dart" },
      ],
    },
    {
      category: "backend",
      items: [
        { name: "Firebase Auth", icon: "firebase" },
        { name: "Cloud Firestore", icon: "firebase" },
        { name: "SQLite", icon: "sqlite" },
      ],
    },
    {
      category: "ocr",
      items: [{ name: "OpenThai", icon: "iapp", details: "2.0 OCR Text · ONNX / Local OCR" }],
    },
    {
      category: "map",
      items: [
        { name: "MapLibre GL", icon: "maplibre", details: "แสดงแผนที่และหมุดอู่" },
        { name: "OpenFreeMap", icon: "openfreemap", details: "แผนที่พื้นหลัง Liberty" },
        { name: "OpenStreetMap", icon: "openstreetmap", details: "ข้อมูลพิกัดอู่" },
        { name: "OSRM", icon: "osrm", details: "คำนวณเส้นทางขับรถเมื่อเปิดใช้" },
        { name: "Google Maps", icon: "googlemaps", details: "เปิดพิกัดและนำทางต่อ" },
      ],
    },
    {
      category: "development",
      items: [
        { name: "Figma", icon: "figma" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "Android Studio", icon: "android-studio", details: "ทดสอบบน Android" },
        { name: "Device Hub", icon: "device-hub", details: "ทดสอบบน iOS" },
        { name: "Xcode", icon: "xcode", details: "Build แอป iOS" },
        { name: "TestFlight", icon: "testflight", details: "ทดสอบบิลด์บน iOS" },
      ],
    },
    {
      category: "ai",
      items: [
        { name: "GPT-6.1-Sol", icon: "chatgpt", details: "Codex" },
        { name: "GPT-6.2-Sol", icon: "chatgpt", details: "Codex" },
        { name: "mattpocock", icon: "ai-skill", details: "Skill" },
        { name: "frontend-design", icon: "ai-skill", details: "Skill" },
        { name: "vercel-react-best-practices", icon: "ai-skill", details: "Skill" },
        { name: "web-design-guidelines", icon: "ai-skill", details: "Skill" },
        { name: "supabase-postgres-best-practices", icon: "ai-skill", details: "Skill" },
      ],
    },
  ] satisfies TechnologyGroup[],
};
