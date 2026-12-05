"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./portfolio-navbar.module.css";

const companySection = "about-codesmash";

const contextLinks = [
  { id: companySection, label: "Overview" },
  { id: "internship-role", label: "Experience" },
];

const projects = [
  { id: "codesmash", label: "CODESMASH" },
  { id: "gobblet", label: "Gobblet" },
  { id: "squest", label: "Squest Game" },
  { id: "spookfly", label: "Spooky Fly" },
  { id: "better-storage", label: "Better Storage" },
  { id: "carcare-ai", label: "CarCare AI" },
  { id: "game-prototypes", label: "Game Prototypes" },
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
      className={styles.header}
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
      <div className={styles.inner}>
        <a className={styles.brand} href={`#${companySection}`} onClick={closeMenus}>
          Internship Portfolio
        </a>
        <button
          ref={mobileButton}
          type="button"
          className={styles.mobileButton}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="portfolio-navigation"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setOpenDropdown(null);
          }}
        >
          <span aria-hidden="true" className={styles.mobileIcon} />
        </button>
        <nav id="portfolio-navigation" className={styles.navigation} aria-label="Portfolio navigation">
          {contextLinks.map(({ id, label }) => (
            <a href={`#${id}`} key={id} aria-current={sectionCurrent(id)} onClick={closeMenus}>
              {label}
            </a>
          ))}
          {dropdowns.map(({ id, label, links }) => (
            <div key={id} className={styles.dropdownGroup}>
              <button
                type="button"
                className={styles.dropdownButton}
                aria-expanded={openDropdown === id}
                aria-controls={`portfolio-${id}`}
                data-current={links.some((link) => link.id === activeSection)}
                onClick={() => setOpenDropdown((current) => current === id ? null : id)}
              >
                {label} <span aria-hidden="true" className={styles.chevron} />
              </button>
              <ul id={`portfolio-${id}`} className={styles.dropdownLinks}>
                {links.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`} aria-current={sectionCurrent(link.id)} onClick={closeMenus}>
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
