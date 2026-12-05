import Image from "next/image";
import { projectClasses } from "./project-classes";

type TechGroup = {
  title: string;
  items: { name: string; icon?: string }[];
};

export function ProjectTechStack({
  id,
  groups,
  headingLevel = 2,
}: {
  id: string;
  groups: TechGroup[];
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const GroupHeading = headingLevel === 2 ? "h3" : "h4";
  const titleId = `${id}-title`;

  return (
    <section id={id} className={projectClasses.section} aria-labelledby={titleId}>
      <Heading id={titleId} className={projectClasses.sectionTitle}>Tech Stack และเครื่องมือที่ใช้</Heading>
      <div className={projectClasses.cmsColumns}>
        {groups.map(({ title, items }) => (
          <div key={title}>
            <GroupHeading>{title}</GroupHeading>
            <ul className="grid grid-cols-4 gap-x-2.5 gap-y-3.5 mbs-3 mbe-0 list-none p-0" role="list">
              {items.map(({ name, icon }) => (
                <li key={name} className="grid content-start justify-items-center gap-1.5 text-center text-[0.8125rem] leading-[1.35] text-home-muted wrap-anywhere">
                  <span className="grid size-13 max-w-full place-items-center rounded-portfolio-control border border-home-line bg-[#f8f8f8]">
                    {icon ? <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/tech-icons/${icon}.png`} alt="" width={30} height={30} unoptimized /> : <span aria-hidden="true" className="text-xs font-semibold">Codex</span>}
                  </span>
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
