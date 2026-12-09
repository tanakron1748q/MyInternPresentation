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
        <div className="site-container header-inner">
          <span className="site-name" lang="en">Internship Portfolio</span>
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
      <main id="main-content" className="site-container pb-[clamp(3rem,7vw,6rem)]" tabIndex={-1}>
        {children}
      </main>
    </>
  );
}
