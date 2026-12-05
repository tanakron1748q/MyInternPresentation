"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./portfolio-navbar.module.css";

const companySection = "about-codesmash";

const contextLinks = [
  { id: companySection, label: "About CodeSmash" },
  { id: "internship-role", label: "Internship Role" },
  { id: "git-workflow", label: "Git & Gitflow" },
  { id: "figma-components", label: "Figma Components" },
];

const projects = [
  { id: "gobblet", label: "Gobblet" },
  { id: "squest", label: "Squest Game" },
  { id: "spookfly", label: "Spooky Fly" },
  { id: "better-storage", label: "Better Storage" },
  { id: "carcare-ai", label: "CarCare AI" },
];

const sections = [...contextLinks.map(({ id }) => id), "codesmash", ...projects.map(({ id }) => id), "game-prototypes"];

export function PortfolioNavbar() {
  const [activeSection, setActiveSection] = useState(companySection);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const projectGroup = useRef<HTMLDivElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const projectButton = useRef<HTMLButtonElement>(null);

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
    if (!mobileOpen && !projectsOpen) return;

    function dismissOnOutsidePress(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (!header.current?.contains(event.target)) setMobileOpen(false);
      if (!projectGroup.current?.contains(event.target)) setProjectsOpen(false);
    }

    document.addEventListener("pointerdown", dismissOnOutsidePress);
    return () => document.removeEventListener("pointerdown", dismissOnOutsidePress);
  }, [mobileOpen, projectsOpen]);

  function closeMenus() {
    setMobileOpen(false);
    setProjectsOpen(false);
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
        if (mobileOpen) {
          closeMenus();
          mobileButton.current?.focus();
        } else if (projectsOpen) {
          setProjectsOpen(false);
          projectButton.current?.focus();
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
            setProjectsOpen(false);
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
          <a href="#codesmash" aria-current={sectionCurrent("codesmash")} onClick={closeMenus}>
            CODESMASH
          </a>
          <div className={styles.projectGroup} ref={projectGroup}>
            <button
              ref={projectButton}
              type="button"
              className={styles.projectButton}
              aria-expanded={projectsOpen}
              aria-controls="portfolio-projects"
              data-current={projects.some(({ id }) => id === activeSection)}
              onClick={() => setProjectsOpen(!projectsOpen)}
            >
              Projects <span aria-hidden="true" className={styles.chevron} />
            </button>
            <ul id="portfolio-projects" className={styles.projectLinks}>
              {projects.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={sectionCurrent(id)} onClick={closeMenus}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a href="#game-prototypes" aria-current={sectionCurrent("game-prototypes")} onClick={closeMenus}>
            Game Prototypes
          </a>
        </nav>
      </div>
    </header>
  );
}
