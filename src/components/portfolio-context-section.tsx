import type { ReactNode } from "react";
import styles from "./project-page.module.css";

type PortfolioContextSectionProps = {
  id: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
};

export function PortfolioContextSection({ id, title, intro, children }: PortfolioContextSectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className={`${styles.project} ${styles.contextSection}`} aria-labelledby={headingId} tabIndex={-1}>
      <header className={styles.contextHeading}>
        <h2 id={headingId} className={styles.heroTitle}>{title}</h2>
        <p className={styles.sectionIntro}>{intro}</p>
      </header>
      {children}
    </section>
  );
}
