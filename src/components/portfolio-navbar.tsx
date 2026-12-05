"use client";

import { useEffect, useRef, useState } from "react";

const navItem = "flex min-h-(--portfolio-navbar-height) items-center border-be-2 border-transparent font-semibold whitespace-nowrap no-underline navbar-mobile:min-h-11 navbar-mobile:rounded-lg navbar-mobile:border-be-0 navbar-mobile:px-3";
const navButton = "cursor-pointer border-0 bg-transparent p-0 leading-[inherit] [font-family:inherit] [font-size:inherit]";

const companySection = "about-codesmash";

const contextLinks = [
  { id: companySection, label: "Overview" },
  { id: "internship-role", label: "Experience" },
];

const projects = [
  { id: "codesmash", label: "CODESMASH" },
  { id: "gobblet", label: "Gobblet" },
  { id: "squest", label: "Squest Game" },
  { id: "game-prototypes", label: "Game Prototypes" },
  { id: "spookfly", label: "Spooky Fly" },
  { id: "better-storage", label: "Better Storage" },
  { id: "carcare-ai", label: "CarCare AI" },
];

const dropdowns = [
  {
    id: "skills",
    label: "Skills",
    links: [
      { id: "git-workflow", label: "Git & Gitflow" },
      { id: "figma-components", label: "Figma Components" },
    ],
  },
  { id: "projects", label: "Projects", links: projects },
] as const;

type DropdownId = (typeof dropdowns)[number]["id"];

const sections = [...contextLinks, ...dropdowns.flatMap(({ links }) => links)].map(({ id }) => id);

export function PortfolioNavbar() {
  const [activeSection, setActiveSection] = useState(companySection);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownId | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map((id) => document.getElementById(id));
    let frame: number | undefined;

    function updateSection() {
      frame = undefined;
      const readingLine = (header.current?.offsetHeight ?? 0) + 56;
      let currentSection = companySection;

      for (const target of targets) {
        if (target && target.getBoundingClientRect().top <= readingLine) {
          currentSection = target.id;
        }
      }

      setActiveSection(currentSection);
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(updateSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen && !openDropdown) return;

    function dismissOnOutsidePress(event: PointerEvent) {
      if (!(event.target instanceof Node) || header.current?.contains(event.target)) return;
      setMobileOpen(false);
      setOpenDropdown(null);
    }

    document.addEventListener("pointerdown", dismissOnOutsidePress);
    return () => document.removeEventListener("pointerdown", dismissOnOutsidePress);
  }, [mobileOpen, openDropdown]);

  function closeMenus() {
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  function sectionCurrent(id: string) {
    return activeSection === id ? "location" : undefined;
  }

  return (
    <header
      ref={header}
      className="portfolio-navbar sticky inset-bs-0 z-10 bg-white text-portfolio-small leading-[1.4] text-[#151515] shadow-[inset_0_-1px_#e8e8e8]"
      lang="en"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (openDropdown) {
          setOpenDropdown(null);
          event.currentTarget.querySelector<HTMLButtonElement>(`[aria-controls="portfolio-${openDropdown}"]`)?.focus();
        } else if (mobileOpen) {
          closeMenus();
          mobileButton.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex min-h-(--portfolio-navbar-height) w-[min(100%_-_2_*_var(--gutter),var(--portfolio-navbar-max-width))] items-center justify-between gap-4">
        <a className="portfolio-nav-brand inline-flex min-h-11 items-center text-[1.125rem] font-bold tracking-[-0.025em] whitespace-nowrap no-underline" href={`#${companySection}`} onClick={closeMenus}>
          Internship Portfolio
        </a>
        <button
          ref={mobileButton}
          type="button"
          className={`portfolio-nav-toggle ${navButton} hidden navbar-mobile:grid navbar-mobile:size-11 navbar-mobile:place-items-center navbar-mobile:rounded-lg navbar-mobile:border navbar-mobile:border-[#e8e8e8]`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="portfolio-navigation"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setOpenDropdown(null);
          }}
        >
          <span aria-hidden="true" className="portfolio-nav-toggle-icon" />
        </button>
        <nav id="portfolio-navigation" className="portfolio-nav-menu flex items-center gap-[clamp(1.25rem,3vw,2.25rem)] navbar-mobile:absolute navbar-mobile:inset-x-0 navbar-mobile:top-full navbar-mobile:hidden navbar-mobile:max-h-[calc(100dvh-var(--portfolio-navbar-height))] navbar-mobile:overflow-auto navbar-mobile:[overscroll-behavior-block:contain] navbar-mobile:border-be navbar-mobile:border-[#e8e8e8] navbar-mobile:bg-white navbar-mobile:px-(--gutter) navbar-mobile:pt-2 navbar-mobile:pb-3 navbar-mobile:shadow-[0_0.75rem_1.5rem_rgb(0_0_0/8%)]" aria-label="Portfolio navigation">
          {contextLinks.map(({ id, label }) => (
            <a className={navItem} href={`#${id}`} key={id} aria-current={sectionCurrent(id)} onClick={closeMenus}>
              {label}
            </a>
          ))}
          {dropdowns.map(({ id, label, links }) => (
            <div key={id} className="relative">
              <button
                type="button"
                className={`portfolio-nav-dropdown-button ${navButton} ${navItem} gap-2.5 navbar-mobile:w-full navbar-mobile:justify-between`}
                aria-expanded={openDropdown === id}
                aria-controls={`portfolio-${id}`}
                data-current={links.some((link) => link.id === activeSection)}
                onClick={() => setOpenDropdown((current) => current === id ? null : id)}
              >
                {label} <span aria-hidden="true" className="portfolio-nav-chevron" />
              </button>
              <ul id={`portfolio-${id}`} className="portfolio-nav-links absolute inset-bs-[calc(100%+0.25rem)] left-1/2 m-0 hidden w-max min-w-44 list-none rounded-xl border border-[#e8e8e8] bg-white p-1.5 shadow-[0_0.5rem_1.5rem_rgb(0_0_0/9%)] [transform:translateX(-50%)] navbar-mobile:static navbar-mobile:w-auto navbar-mobile:min-w-0 navbar-mobile:transform-none navbar-mobile:border-0 navbar-mobile:p-0 navbar-mobile:shadow-none">
                {links.map((link) => (
                  <li key={link.id}>
                    <a className="flex min-h-11 items-center rounded-lg px-3 whitespace-nowrap no-underline navbar-mobile:ps-6 navbar-mobile:wrap-anywhere navbar-mobile:whitespace-normal" href={`#${link.id}`} aria-current={sectionCurrent(link.id)} onClick={closeMenus}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
