import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeading } from "./page-heading";
import { PortfolioNavbar, type PortfolioContextRoute } from "./portfolio-navbar";
import styles from "./portfolio-context-page.module.css";
import projectStyles from "./project-page.module.css";

type PortfolioContextPageProps = {
  route: PortfolioContextRoute;
  title: string;
  intro: ReactNode;
  children: ReactNode;
};

export function PortfolioContextPage({ route, title, intro, children }: PortfolioContextPageProps) {
  return (
    <>
      <a className={`skip-link ${styles.skipLink}`} href="#main-content">ข้ามไปยังเนื้อหา</a>
      <PortfolioNavbar currentPage={route} />
      <main id="main-content" className={projectStyles.page} aria-labelledby="page-title" tabIndex={-1}>
        <div className={projectStyles.container}>
          <div className={styles.heading} data-page-intro>
            <PageHeading title={title}>{intro}</PageHeading>
          </div>
          {children}
          <footer className={styles.footer}>
            <Link className={`back-link ${styles.returnLink}`} href="/#codesmash">
              <span aria-hidden="true">←</span> กลับไปดูโปรเจกต์ฝึกงาน
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
