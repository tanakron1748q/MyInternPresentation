"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";
import { ProjectDisclosureItem } from "@/components/project-disclosures";

const propertyLabel = "grid gap-1 text-home-muted";
const propertyPair = "grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] items-center gap-2";
const fieldControl = "w-full min-w-0 min-h-9.5 rounded-md border border-[#a5a1a0] bg-white px-2.5 py-1.5 text-[1rem] text-(color:--home-ink)";
const propertyRow = "flex items-center justify-between gap-2.5";
const propertyInput = "m-0 cursor-pointer accent-(color:--primary)";
const disabledControl = "disabled:cursor-not-allowed disabled:border-[#d7d5d5] disabled:bg-[#e7e5e5] disabled:text-[#575353]";
const simulatedFocus = "outline-3 outline-offset-2 outline-(color:--primary)";
const feedback = "text-[0.8125rem] empty:absolute";
const buttonMotion = "motion-safe:transition-[scale,background-color,box-shadow] motion-safe:duration-150 motion-safe:ease-(--motion-ease) motion-safe:enabled:active:scale-[0.975]";
const playgroundPanel = [
  "grid grid-cols-[minmax(0,1fr)_minmax(15rem,17.5rem)] rounded-portfolio-control border border-home-line bg-white text-[0.875rem] wrap-anywhere",
  "[&_:is(button,input,select,option)]:[font-family:inherit]",
  "[&_:is(button,input,select):focus-visible]:[outline:2px_solid_var(--home-muted)]!",
  "[&_:is(button,input,select):focus-visible]:outline-offset-1!",
  "[@media(max-width:44rem)]:grid-cols-[minmax(0,1fr)]",
].join(" ");

const demoButton = [
  buttonMotion,
  "inline-flex min-h-10.5 max-w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-transparent px-4 py-2 font-bold leading-[1.4]",
  "[--button-color:var(--primary)] [--button-ink:white] [--button-tint:0%]",
  "bg-[color-mix(in_srgb,var(--button-color),#281912_var(--button-tint))] text-(color:--button-ink)",
  "data-[full-width=true]:w-full",
  "data-[variant=Secondary]:[--button-color:#fce1dd] data-[variant=Secondary]:[--button-ink:#832416]",
  "data-[variant=Outline]:[--button-color:white] data-[variant=Outline]:[--button-ink:var(--accent-deep)] data-[variant=Outline]:border-current",
  "data-[variant=Ghost]:[--button-color:transparent] data-[variant=Ghost]:[--button-ink:#342c28]",
  "data-[variant=Danger]:[--button-color:#8f1637]",
  "data-[size=Small]:min-h-8 data-[size=Small]:px-2.5 data-[size=Small]:py-1.5 data-[size=Small]:text-[0.8125rem]",
  "data-[size=Large]:min-h-13 data-[size=Large]:px-5 data-[size=Large]:py-2.5 data-[size=Large]:text-[1.0625rem]",
  "[&:is(:enabled:hover:not(:active,[data-state=Pressed]),[data-state=Hover]:not(:active))]:[--button-tint:14%]",
  "[&:is(:enabled:active,[data-state=Pressed])]:[--button-tint:27%] [&:is(:enabled:active,[data-state=Pressed])]:shadow-[inset_0_2px_3px_#0003]",
  "data-[state=Focus]:outline-3 data-[state=Focus]:outline-offset-2 data-[state=Focus]:outline-(color:--primary)",
  "data-[state=Disabled]:disabled:cursor-not-allowed data-[state=Disabled]:disabled:border-[#d7d5d5] data-[state=Disabled]:disabled:[--button-color:#e7e5e5] data-[state=Disabled]:disabled:[--button-ink:#575353]",
  "data-[state=Loading]:cursor-wait",
].join(" ");

function useProperties<T extends object>(defaults: T) {
  const [properties, setProperties] = useState(defaults);

  function change<K extends keyof T>(name: K, value: T[K]) {
    setProperties((current) => ({ ...current, [name]: value }));
  }

  return { properties, change, reset: () => setProperties(defaults) };
}

function Playground({ name, preview, children, onReset }: {
  name: string;
  preview: ReactNode;
  children: ReactNode;
  onReset: () => void;
}) {
  return (
    <ProjectDisclosureItem title={`ลองปรับ ${name}`} className="mbs-5 border-y border-home-line">
      <div role="group" aria-label={`ตัวทดลอง ${name}`} className={playgroundPanel}>
        <div aria-label={`พรีวิว ${name}`} role="group" className="grid min-h-56 min-w-0 grid-cols-[minmax(0,1fr)] place-items-center rounded-s-(--radius-control) bg-[#f5f5f6] bg-[radial-gradient(circle,#c8c9cb_1px,transparent_1px)] bg-size-[16px_16px] p-[clamp(0.75rem,3vw,2rem)] *:max-w-full *:min-w-0 [@media(max-width:44rem)]:min-h-44 [@media(max-width:44rem)]:rounded-s-none [@media(max-width:44rem)]:rounded-t-(--radius-control)">{preview}</div>
        <div className="grid content-start gap-2.5 border-s border-home-line p-4 [@media(max-width:44rem)]:border-s-0 [@media(max-width:44rem)]:border-bs" role="group" aria-label={`Properties ของ ${name}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong>Properties</strong>
            <button type="button" className={`${buttonMotion} cursor-pointer rounded-md border border-home-line bg-white px-2.5 py-1.5 text-(color:--accent-deep) hover:bg-(color:--accent-wash)`} onClick={onReset}>คืนค่าเริ่มต้น</button>
          </div>
          {children}
        </div>
      </div>
    </ProjectDisclosureItem>
  );
}

function Choice({ label, value, options, onChange, stacked = false }: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  stacked?: boolean;
}) {
  return (
    <label className={stacked ? propertyLabel : `${propertyLabel} ${propertyPair}`}>
      {label}
      <select className={fieldControl} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function TextProperty({ label, value, onChange }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className={`${propertyLabel} ${propertyPair}`}>
      {label}
      <input className={fieldControl} value={value} maxLength={100} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Toggle({ label, checked, onChange }: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className={`${propertyRow} min-h-8 cursor-pointer text-home-muted`}>
      {label}
      <input className={`${propertyInput} size-4.5`} type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}

function Slider({ label, value, min, max, onChange }: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className={propertyLabel}>
      <span className={propertyRow}>{label}<span className="shrink-0 tabular-nums">{value} px</span></span>
      <input className={`${propertyInput} w-full`} type="range" min={min} max={max} value={value} onChange={(event) => onChange(event.target.valueAsNumber)} />
    </label>
  );
}

const icons: Readonly<Record<string, string>> = { Plus: "+", Check: "✓", Arrow: "→", Star: "★" };

const buttonDefaults = {
  variant: "Primary", size: "Medium", state: "Default", label: "ดำเนินการต่อ",
  leading: false, trailing: true, leadingIcon: "Plus", trailingIcon: "Arrow", fullWidth: false,
};

export function ButtonPlayground() {
  const { properties, change, reset } = useProperties(buttonDefaults);
  const [presses, setPresses] = useState(0);
  const { variant, size, state, label, leading, trailing, leadingIcon, trailingIcon, fullWidth } = properties;
  const loading = state === "Loading";

  return (
    <Playground
      name="Button"
      onReset={() => { reset(); setPresses(0); }}
      preview={
        <div className="grid w-80 justify-items-center gap-2">
          <button
            type="button"
            className={demoButton}
            data-variant={variant}
            data-size={size}
            data-state={state}
            data-full-width={fullWidth}
            disabled={state === "Disabled" || loading}
            aria-busy={loading}
            aria-label={label.trim() ? undefined : "ปุ่มทดลอง"}
            onClick={() => setPresses((count) => count + 1)}
          >
            {loading ? <span className="size-[1em] shrink-0 rounded-full border-2 border-current border-e-transparent motion-safe:animate-spin motion-safe:[animation-duration:750ms]" aria-hidden="true" /> : leading && <span aria-hidden="true">{icons[leadingIcon]}</span>}
            <span>{label}</span>
            {trailing && <span aria-hidden="true">{icons[trailingIcon]}</span>}
          </button>
          <span className={feedback} role="status">{presses > 0 && `กดปุ่มแล้ว ${presses} ครั้ง`}</span>
        </div>
      }
    >
      <Choice label="Variant" value={variant} options={["Primary", "Secondary", "Outline", "Ghost", "Danger"]} onChange={(value) => change("variant", value)} />
      <Choice label="Size" value={size} options={["Small", "Medium", "Large"]} onChange={(value) => change("size", value)} />
      <Choice label="State" value={state} options={["Default", "Hover", "Pressed", "Focus", "Disabled", "Loading"]} onChange={(value) => change("state", value)} />
      <TextProperty label="ข้อความบนปุ่ม" value={label} onChange={(value) => change("label", value)} />
      <Toggle label="แสดงไอคอนซ้าย" checked={leading} onChange={(value) => change("leading", value)} />
      {leading && <Choice label="สลับไอคอนซ้าย" value={leadingIcon} options={Object.keys(icons)} onChange={(value) => change("leadingIcon", value)} />}
      <Toggle label="แสดงไอคอนขวา" checked={trailing} onChange={(value) => change("trailing", value)} />
      {trailing && <Choice label="สลับไอคอนขวา" value={trailingIcon} options={Object.keys(icons)} onChange={(value) => change("trailingIcon", value)} />}
      <Toggle label="เต็มความกว้าง" checked={fullWidth} onChange={(value) => change("fullWidth", value)} />
    </Playground>
  );
}

const fieldPresets: Readonly<Record<string, { type: string; label: string; placeholder: string; helper: string; error: string }>> = {
  Email: { type: "email", label: "อีเมล", placeholder: "you@example.com", helper: "ใช้อีเมลที่คุณติดต่อได้", error: "กรอกอีเมลให้ถูกต้อง" },
  Password: { type: "password", label: "รหัสผ่าน", placeholder: "กรอกรหัสผ่าน", helper: "ใช้รหัสผ่านอย่างน้อย 8 ตัวอักษร", error: "รหัสผ่านสั้นเกินไป" },
  Search: { type: "search", label: "ค้นหา", placeholder: "พิมพ์คำค้น", helper: "ค้นหาจากชื่อสินค้า", error: "กรอกคำค้นอย่างน้อย 2 ตัวอักษร" },
  Phone: { type: "tel", label: "เบอร์โทรศัพท์", placeholder: "08x xxx xxxx", helper: "ใช้หมายเลขโทรศัพท์ 10 หลัก", error: "กรอกเบอร์โทรศัพท์ให้ครบ 10 หลัก" },
};

const inputDefaults = { variant: "Email", state: "Default", showLabel: true, showHelper: true, showError: true, value: "" };

export function InputPlayground() {
  const { properties, change, reset } = useProperties(inputDefaults);
  const fieldId = useId();
  const { variant, state, showLabel, showHelper, showError, value } = properties;
  const field = fieldPresets[variant];
  const invalid = state === "Error";
  const message = invalid ? showError && field.error : showHelper && field.helper;
  const messageId = `${fieldId}-message`;

  return (
    <Playground
      name="Input Field"
      onReset={reset}
      preview={
        <div className="grid w-80 gap-1.5">
          {showLabel && <label className="font-bold" htmlFor={fieldId}>{field.label}</label>}
          <input
            className={`${fieldControl} ${state === "Focus" ? simulatedFocus : ""} ${disabledControl} aria-[invalid=true]:border-(color:--primary)`}
            id={fieldId}
            type={field.type}
            value={value}
            placeholder={field.placeholder}
            disabled={state === "Disabled"}
            aria-label={showLabel ? undefined : field.label}
            aria-invalid={invalid}
            aria-describedby={message ? messageId : undefined}
            onChange={(event) => change("value", event.target.value)}
          />
          {message && <span id={messageId} className={invalid ? "text-(color:--accent-deep)" : undefined}>{message}</span>}
        </div>
      }
    >
      <Choice label="Variant" value={variant} options={Object.keys(fieldPresets)} onChange={(next) => { change("variant", next); change("value", ""); }} />
      <Choice label="State" value={state} options={["Default", "Focus", "Error", "Disabled"]} onChange={(next) => change("state", next)} />
      <Toggle label="แสดง Label" checked={showLabel} onChange={(next) => change("showLabel", next)} />
      <Toggle label="แสดง Helper Text" checked={showHelper} onChange={(next) => change("showHelper", next)} />
      <Toggle label="แสดง Error Message" checked={showError} onChange={(next) => change("showError", next)} />
    </Playground>
  );
}

const badgeColors: Readonly<Record<string, string>> = {
  New: "bg-[#d9f1e5] text-[#16462f]",
  Sale: "bg-[#fce1dd] text-[#832416]",
  "Best Seller": "bg-[#f9e9ba] text-[#553703]",
};

const productDefaults = {
  layout: "Normal", theme: "Light", stock: "In stock", title: "หมวก CODESMASH",
  showBadge: true, badge: "New", showRating: true, showCart: true,
};

export function ProductPlayground() {
  const { properties, change, reset } = useProperties(productDefaults);
  const [quantity, setQuantity] = useState(0);
  const { layout, theme, stock, title, showBadge, badge, showRating, showCart } = properties;
  const inStock = stock === "In stock";
  const imageSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/codesmash/company-helmet-3d.webp`;

  return (
    <Playground
      name="Product Card"
      onReset={() => { reset(); setQuantity(0); }}
      preview={
        <div className="group/product grid w-60 overflow-hidden rounded-xl border border-home-line bg-white data-[theme=Dark]:border-[#49474e] data-[theme=Dark]:bg-[#25242a] data-[theme=Dark]:text-white data-[theme=Dark]:scheme-dark data-[layout=Compact]:w-42 data-[layout=Featured]:w-84 data-[layout=Horizontal]:w-92 data-[layout=Horizontal]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" data-layout={layout} data-theme={theme}>
          <div className="relative grid place-items-center bg-[#e9e4e0]">
            <Image className="block aspect-[16/10] h-auto w-full object-contain group-data-[layout=Compact]/product:aspect-2/1" src={imageSrc} alt="หมวก CODESMASH" width={240} height={240} unoptimized />
            {showBadge && <span className={`absolute inset-bs-2 inset-s-2 rounded-md px-2 py-0.5 text-[0.75rem] font-bold ${badgeColors[badge]}`} data-badge={badge}>{badge}</span>}
          </div>
          <div className="grid min-w-0 content-start gap-1.5 p-3">
            <strong className="group-data-[layout=Featured]/product:text-[1.125rem]">{title}</strong>
            <span>฿790</span>
            {showRating && <span aria-label="คะแนน 4.8 จาก 5 ดาว"><span className="text-[#a36100] group-data-[theme=Dark]/product:text-[#ffca72]" aria-hidden="true">★</span> 4.8</span>}
            {showCart && (
              <button
                type="button"
                className={demoButton}
                data-variant="Primary"
                data-size="Small"
                data-state={inStock ? "Default" : "Disabled"}
                disabled={!inStock}
                onClick={() => setQuantity((count) => count + 1)}
              >
                {inStock ? "เพิ่มลงตะกร้า" : "สินค้าหมด"}
              </button>
            )}
            <span className={feedback} role="status">{quantity > 0 && `ในตะกร้า ${quantity} ชิ้น`}</span>
          </div>
        </div>
      }
    >
      <Choice label="Layout" value={layout} options={["Normal", "Compact", "Horizontal", "Featured"]} onChange={(value) => change("layout", value)} />
      <Choice label="Theme" value={theme} options={["Light", "Dark"]} onChange={(value) => change("theme", value)} />
      <Choice label="Stock" value={stock} options={["In stock", "Out of stock"]} onChange={(value) => change("stock", value)} />
      <TextProperty label="ชื่อสินค้า" value={title} onChange={(value) => change("title", value)} />
      <Toggle label="แสดง Badge" checked={showBadge} onChange={(value) => change("showBadge", value)} />
      {showBadge && <Choice label="สลับ Badge" value={badge} options={["New", "Sale", "Best Seller"]} onChange={(value) => change("badge", value)} />}
      <Toggle label="แสดง Rating" checked={showRating} onChange={(value) => change("showRating", value)} />
      <Toggle label="แสดง Add to Cart" checked={showCart} onChange={(value) => change("showCart", value)} />
    </Playground>
  );
}

const layoutPresets: Readonly<Record<string, { text: string; details: string; detailsLabel: string }>> = {
  "Navigation Bar": { text: "Studio North", details: "ผลงาน · เกี่ยวกับเรา · ติดต่อ", detailsLabel: "แสดงเมนู" },
  "User Profile Card": { text: "ณิชา วัฒนกิจ", details: "Product Designer · กรุงเทพฯ", detailsLabel: "แสดงตำแหน่งและเมือง" },
  "Pricing Card": { text: "Studio Plan", details: "พื้นที่สำหรับ 5 โปรเจกต์ · แชร์งานกับทีม", detailsLabel: "แสดงรายการฟีเจอร์" },
  "Notification List": { text: "ณิชาแสดงความคิดเห็นในไฟล์ Product Card", details: "5 นาทีที่แล้ว", detailsLabel: "แสดงเวลา" },
};

const layoutClasses: Readonly<Record<string, string>> = {
  "Navigation Bar": "flex-wrap items-center justify-between",
  "User Profile Card": "items-center",
  "Pricing Card": "flex-col items-stretch",
  "Notification List": "items-center [@container(max-width:12rem)]:flex-wrap",
};

const layoutDefaults = {
  template: "Navigation Bar", text: layoutPresets["Navigation Bar"].text, width: 420,
  padding: 16, gap: 12, sizing: "Fill container", showDetails: true,
};

function LayoutExample({ template, text, showDetails }: { template: string; text: string; showDetails: boolean }) {
  const details = layoutPresets[template].details;

  if (template === "Navigation Bar") {
    return (
      <>
        <strong>{text}</strong>
        {showDetails && (
          <>
            <span className="text-home-muted [@container(max-width:22rem)]:hidden">{details}</span>
            <details className="hidden [@container(max-width:22rem)]:block">
              <summary className="cursor-pointer text-(color:--accent-deep)">เมนู</summary>
              <span>{details}</span>
            </details>
          </>
        )}
      </>
    );
  }

  if (template === "Pricing Card") {
    return (
      <>
        <strong>{text}</strong>
        <span>฿290 / เดือน</span>
        {showDetails && <span>{details}</span>}
        <span className="rounded-md bg-(color:--accent-wash) px-2 py-1 text-center text-(color:--accent-deep)">เลือกแพ็กเกจ</span>
      </>
    );
  }

  return (
    <>
      <span className="grid h-7 flex-[0_0_1.75rem] place-items-center rounded-full bg-[#e8e2ee] font-bold text-[#432b54]" aria-hidden="true">ณ</span>
      <div className={`flex min-w-0 flex-1 flex-col gap-1 ${template === "Notification List" ? "[@container(max-width:12rem)]:basis-full" : ""}`}>
        <strong>{text}</strong>
        {showDetails && <small className="text-home-muted">{details}</small>}
      </div>
      {template === "Notification List" && <span className="rounded-md bg-(color:--accent-wash) px-1 py-0.5 text-[0.75rem] font-bold text-(color:--accent-deep)">ใหม่</span>}
    </>
  );
}

export function AutoLayoutPlayground() {
  const { properties, change, reset } = useProperties(layoutDefaults);
  const { template, text, width, padding, gap, sizing, showDetails } = properties;
  const [previewVersion, setPreviewVersion] = useState(0);

  return (
    <Playground
      name="Auto Layout"
      onReset={() => { reset(); setPreviewVersion((version) => version + 1); }}
      preview={
        <div className="@container rounded-md border border-dashed border-(color:--primary) p-1.5" style={{ width }}>
          <div
            className={`flex max-w-full rounded-md border border-home-line bg-white leading-[1.4] ${layoutClasses[template]}`}
            data-template={template}
            style={{ width: sizing === "Hug contents" ? "fit-content" : "100%", padding, gap }}
          >
            <LayoutExample key={`${template}-${previewVersion}`} template={template} text={text} showDetails={showDetails} />
          </div>
        </div>
      }
    >
      <Choice stacked label="ตัวอย่าง" value={template} options={Object.keys(layoutPresets)} onChange={(value) => { change("template", value); change("text", layoutPresets[value].text); }} />
      <TextProperty label="ข้อความหลัก" value={text} onChange={(value) => change("text", value)} />
      <Choice stacked label="การกำหนดความกว้าง" value={sizing} options={["Fill container", "Hug contents"]} onChange={(value) => change("sizing", value)} />
      <Slider label="ความกว้างเฟรมสูงสุด" value={width} min={160} max={640} onChange={(value) => change("width", value)} />
      <Slider label="Padding" value={padding} min={0} max={32} onChange={(value) => change("padding", value)} />
      <Slider label="Gap" value={gap} min={0} max={32} onChange={(value) => change("gap", value)} />
      <Toggle label={layoutPresets[template].detailsLabel} checked={showDetails} onChange={(value) => change("showDetails", value)} />
    </Playground>
  );
}
