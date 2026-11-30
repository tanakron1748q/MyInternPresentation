import Link from "next/link";
import type { ReactNode } from "react";
import { caseStudy } from "@/app/case-studies/corporate-website/content";

const navigation = [
  { page: "home", href: "/", label: "หน้าแรก" },
  { page: "case-study", href: caseStudy.href, label: "กรณีศึกษา" },
] as const;

type SiteFrameProps = {
  page: (typeof navigation)[number]["page"];
  children: ReactNode;
};

export function SiteFrame({ page, children }: SiteFrameProps) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        ข้ามไปยังเนื้อหา
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <span className="site-name">
            <span className="site-mark" aria-hidden="true" />
            พอร์ตฝึกงาน
          </span>
          <nav aria-label="เมนูหลัก">
            <ul className="site-nav">
              {navigation.map((item) => (
                <li key={item.page}>
                  <Link
                    href={item.href}
                    aria-current={page === item.page ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main-content" className="container page-main" tabIndex={-1}>
        {children}
      </main>
    </>
  );
}
