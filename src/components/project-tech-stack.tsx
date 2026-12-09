import Image from "next/image";
import { projectClasses } from "./project-classes";

const categoryTitles = {
  frontend: "Frontend",
  backend: "Backend",
  "game-engine": "Game engine",
  ocr: "OCR",
  map: "Map",
  development: "Development Tools",
  ai: "AI Tools",
};

type Technology = {
  name: string;
  icon: string;
  details?: string;
};

export type TechnologyGroup = {
  category: keyof typeof categoryTitles;
  items: Technology[];
};

// Give wide or padded marks more room and keep solid square marks in proportion.
const logoSizes: Partial<Record<string, number>> = {
  antigravity: 32,
  chatgpt: 32,
  cloudflare: 32,
  "cocos-creator": 32,
  "dnd-kit": 32,
  docker: 32,
  express: 32,
  phaser: 32,
  tailwindcss: 32,
  javascript: 28,
  nextdotjs: 28,
  typescript: 28,
};

function TechStackItem({ name, icon, details }: Technology) {
  const size = logoSizes[icon] ?? 30;

  return (
    <li className="flex w-24 max-w-full shrink-0 flex-col items-center gap-2 text-center wrap-anywhere">
      <span className="grid size-14 place-items-center rounded-xl border border-home-line bg-[#f8f8f8]">
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/tech-icons/${icon}.png`}
          alt=""
          width={size}
          height={size}
          className="object-contain"
          unoptimized
        />
      </span>
      <div className="text-[0.875rem] leading-snug">
        <span className="font-semibold">{name}</span>
        {details && (
          <span className="mt-0.5 block text-[0.75rem] text-home-muted">
            {details}
          </span>
        )}
      </div>
    </li>
  );
}

function TechStackGroup({ category, items, headingLevel }: TechnologyGroup & { headingLevel: 3 | 4 }) {
  const Heading = headingLevel === 3 ? "h3" : "h4";

  return (
    <div>
      <Heading className="text-[1.0625rem]">{categoryTitles[category]}</Heading>
      <ul
        className={`tech-stack-items mt-3 mb-0 flex flex-wrap gap-x-4 gap-y-6 list-none p-0${category === "ai" || category === "map" ? " [&>li]:w-28" : ""}`}
        role="list"
      >
        {items.map((item) => <TechStackItem key={item.name} {...item} />)}
      </ul>
    </div>
  );
}

export function TechStack({
  id,
  groups,
  headingLevel = 2,
}: {
  id: string;
  groups: TechnologyGroup[];
  headingLevel?: 2 | 3;
}) {
  const visibleGroups = groups.filter(({ items }) => items.length > 0);
  if (!visibleGroups.length) return null;

  const Heading = headingLevel === 2 ? "h2" : "h3";
  const titleId = `${id}-title`;

  return (
    <section id={id} className={projectClasses.section} aria-labelledby={titleId}>
      <Heading id={titleId} className={`${projectClasses.sectionTitle} border-be border-home-line pbe-6`}>
        Tech Stack และเครื่องมือที่ใช้
      </Heading>
      <div className="@container/tech-stack mt-6 grid gap-8">
        {visibleGroups.map((group) => (
          <TechStackGroup key={group.category} {...group} headingLevel={headingLevel === 2 ? 3 : 4} />
        ))}
      </div>
    </section>
  );
}
