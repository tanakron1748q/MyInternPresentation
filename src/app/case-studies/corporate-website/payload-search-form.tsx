"use client";

import { useState, type FormEvent } from "react";

const searchControl = "min-h-11 rounded-portfolio-control border px-3 py-1.5 [font:inherit]";
const sampleProjects = ["เว็บไซต์องค์กร", "หน้าแสดงผลงาน", "ฟอร์มสมัครงาน"];

export function PayloadSearchForm({ headingLevel }: { headingLevel: 2 | 3 }) {
  const [query, setQuery] = useState<string | null>(null);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const matches = query === null
    ? []
    : sampleProjects.filter((title) => title.toLowerCase().includes(query.toLowerCase()));

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setQuery(String(fields.get("q") ?? "").trim());
  }

  return (
    <div className="rounded-portfolio-control border border-[#dadada] bg-[#f5f5f5] p-[clamp(0.875rem,2vw,1.25rem)] [&_p]:mbs-1.5 [&_p]:text-[#555]">
      <Heading className="text-[clamp(1.25rem,1.1rem+0.4vw,1.4375rem)]">ลองค้นหาผลงาน</Heading>
      <p>ฟอร์มนี้สาธิตการค้นหาด้วยข้อมูลตัวอย่างในหน้าเว็บ</p>
      <form className="mbs-4 flex flex-wrap [align-items:end] gap-2.5" onSubmit={search} role="search">
        <label className="grid min-inline-0 flex-[1_1_12rem] gap-1 font-semibold">
          ชื่อผลงาน
          <input className={`${searchControl} w-full border-[#999] bg-white text-[#151515]`} name="q" type="search" placeholder="เช่น เว็บไซต์" />
        </label>
        <button className={`${searchControl} cursor-pointer border-[#151515] bg-[#151515] text-white hover:bg-[#333]`} type="submit">ค้นหา</button>
      </form>
      <div aria-live="polite">
        {query !== null && (
          <>
            <p>{matches.length ? `พบ ${matches.length} ผลงาน` : "ไม่พบผลงานที่ตรงกับคำค้น"}</p>
            {matches.length > 0 && (
              <ul className="mbs-1 mbe-0 ps-5.5">
                {matches.map((title) => <li key={title}>{title}</li>)}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
