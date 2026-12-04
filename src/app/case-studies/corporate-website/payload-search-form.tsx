"use client";

import { useState, type FormEvent } from "react";
import styles from "./payload-example.module.css";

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
    <div className={styles.demo}>
      <Heading>ลองค้นหาผลงาน</Heading>
      <p>ฟอร์มนี้สาธิตการค้นหาด้วยข้อมูลตัวอย่างในหน้าเว็บ</p>
      <form className={styles.form} onSubmit={search} role="search">
        <label>
          ชื่อผลงาน
          <input name="q" type="search" placeholder="เช่น เว็บไซต์" />
        </label>
        <button type="submit">ค้นหา</button>
      </form>
      <div className={styles.results} aria-live="polite">
        {query !== null && (
          <>
            <p>{matches.length ? `พบ ${matches.length} ผลงาน` : "ไม่พบผลงานที่ตรงกับคำค้น"}</p>
            {matches.length > 0 && (
              <ul>
                {matches.map((title) => <li key={title}>{title}</li>)}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
