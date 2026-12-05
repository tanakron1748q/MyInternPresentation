import type { ReactNode } from "react";

const summary = "project-disclosure-summary group/summary grid cursor-pointer list-none items-center gap-3 py-3.75 ps-1 pe-2.5 portfolio-mobile:gap-y-1";

export type ProjectDisclosure = {
  id: string;
  title: string;
  heading?: string;
  content: ReactNode;
};

export function ProjectDisclosureItem({ title, heading, children, className = "", initiallyOpen }: {
  title: string;
  heading?: string;
  children: ReactNode;
  className?: string;
  initiallyOpen?: boolean;
}) {
  return (
    <details open={initiallyOpen} className={`project-disclosure ${className}`}>
      <summary className={heading
        ? `${summary} grid-cols-[minmax(0,15.625rem)_minmax(0,1fr)_auto] portfolio-mobile:grid-cols-[minmax(0,1fr)_auto]`
        : `${summary} grid-cols-[minmax(0,1fr)_auto]`}>
        <strong className="font-semibold motion-safe:transition-transform motion-safe:duration-100 motion-safe:group-active/summary:translate-y-px">{title}</strong>
        {heading && <span className="text-home-muted portfolio-mobile:col-start-1 portfolio-mobile:row-start-2 portfolio-mobile:text-portfolio-small">{heading}</span>}
        <span className={`project-disclosure-chevron portfolio-mobile:col-start-2 portfolio-mobile:row-start-1 ${heading ? "portfolio-mobile:row-span-2" : ""}`} aria-hidden="true" />
      </summary>
      <div className="project-disclosure-body">
        <div className="px-[clamp(0.25rem,2vw,1rem)] py-[clamp(1rem,3vw,1.75rem)]">{children}</div>
      </div>
    </details>
  );
}

export function ProjectDisclosures({
  items,
  ordered = false,
}: {
  items: ProjectDisclosure[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";

  return (
    <List className="project-disclosures m-0 mt-5 list-none border-be border-home-line p-0" role="list">
      {items.map(({ id, title, heading, content }) => (
        <li key={id} className="border-bs border-home-line">
          <ProjectDisclosureItem title={title} heading={heading}>{content}</ProjectDisclosureItem>
        </li>
      ))}
    </List>
  );
}
