import type { ReactNode } from "react";
import { projectClasses } from "./project-classes";

type PortfolioContextSectionProps = {
  id: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
};

export function PortfolioContextSection({ id, title, intro, children }: PortfolioContextSectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className="scroll-mbs-4 border-bs border-home-line" aria-labelledby={headingId} tabIndex={-1}>
      <header className="pbs-[clamp(2.5rem,5vw,4rem)] pbe-[clamp(1.25rem,3vw,2rem)]">
        <h2 id={headingId} className={projectClasses.heroTitle}>{title}</h2>
        <p className={projectClasses.sectionIntro}>{intro}</p>
      </header>
      {children}
    </section>
  );
}
