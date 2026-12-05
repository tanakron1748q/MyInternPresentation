"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioProjects } from "./portfolio-projects";

const controlClass = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-portfolio-control border border-home-line bg-white text-lg text-(--accent) hover:bg-(--accent-wash) aria-disabled:cursor-default aria-disabled:bg-white aria-disabled:text-home-muted";

export function ProjectIndex() {
  const list = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const element = list.current;
    if (!element) return;

    const updateControls = () => {
      setAtStart(element.scrollLeft <= 1);
      setAtEnd(element.scrollWidth - element.clientWidth - element.scrollLeft <= 1);
    };

    const resizeObserver = new ResizeObserver(updateControls);
    resizeObserver.observe(element);
    element.addEventListener("scroll", updateControls, { passive: true });

    return () => {
      resizeObserver.disconnect();
      element.removeEventListener("scroll", updateControls);
    };
  }, []);

  function scrollProjects(direction: -1 | 1) {
    const element = list.current;
    const first = element?.querySelector("li");
    const second = element?.querySelector<HTMLLIElement>("li:nth-child(2)");
    if (!element || !first || !second) return;

    element.scrollBy({
      left: (second.offsetLeft - first.offsetLeft) * direction,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section id="project-index" tabIndex={-1} aria-labelledby="project-index-title" className="border-bs border-home-line py-[clamp(1.25rem,3vw,2.25rem)]">
      <div className="flex items-center justify-between gap-3">
        <h2 id="project-index-title" className="text-portfolio-heading tracking-[-0.025em]">โปรเจกต์ฝึกงาน</h2>
        <div className="flex gap-2">
          <button type="button" aria-label="เลื่อนไปยังโปรเจกต์ก่อนหน้า" aria-controls="project-index-list" aria-disabled={atStart} className={controlClass} onClick={() => { if (!atStart) scrollProjects(-1); }}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="เลื่อนไปยังโปรเจกต์ถัดไป" aria-controls="project-index-list" aria-disabled={atEnd} className={controlClass} onClick={() => { if (!atEnd) scrollProjects(1); }}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <ul ref={list} id="project-index-list" role="list" className="relative mbs-3 grid snap-x snap-mandatory list-none auto-cols-[max(14rem,29%)] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain p-0 pb-2 portfolio-mobile:auto-cols-[80%]">
        {portfolioProjects.map(({ id, label, description }) => (
          <li key={id} className="snap-start">
            <a href={`#${id}`} className="flex h-full min-h-24 items-center justify-between gap-3 rounded-portfolio-control border border-home-line bg-(--home-wash) px-4 py-3 text-(--home-ink) no-underline hover:border-(--accent) hover:text-(--accent-deep) focus-visible:outline-offset-[-4px]">
              <div className="min-w-0">
                <h3 className="text-(length:--text-body)">{label}</h3>
                <p className="mbs-0.5 text-portfolio-small text-home-muted">{description}</p>
              </div>
              <span aria-hidden="true" className="text-(--accent)">↓</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
