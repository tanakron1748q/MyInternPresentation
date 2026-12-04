"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./portfolio-navbar.module.css";

const contextPages = [
  { href: "/company/", label: "About CodeSmash" },
] as const;

const projects = [
  { id: "gobblet", label: "Gobblet" },
  { id: "squest", label: "Squest Game" },
  { id: "spookfly", label: "Spooky Fly" },
  { id: "better-storage", label: "Better Storage" },
  { id: "carcare-ai", label: "CarCare AI" },
];

const sections = ["codesmash", ...projects.map(({ id }) => id), "game-prototypes"];

type PortfolioNavbarProps = {
  currentContext?: (typeof contextPages)[number]["href"];
};

export function PortfolioNavbar({ currentContext }: PortfolioNavbarProps) {
  const [activeSection, setActiveSection] = useState("codesmash");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const projectGroup = useRef<HTMLDivElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const projectButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (currentContext) return;

    const targets = sections.map((id) => document.getElementById(id));
    let frame: number | undefined;

    function updateSection() {
      frame = undefined;
      const readingLine = (header.current?.offsetHeight ?? 0) + 56;
      let currentSection = "codesmash";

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
  }, [currentContext]);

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

  function sectionHref(id: string) {
    return currentContext ? `/#${id}` : `#${id}`;
  }

  function sectionCurrent(id: string) {
    return !currentContext && activeSection === id ? "location" : undefined;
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
        <Link className={styles.brand} href={currentContext ? "/" : "#codesmash"} onClick={closeMenus}>
          Internship Portfolio
        </Link>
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
          {contextPages.map(({ href, label }) => (
            <Link href={href} key={href} aria-current={currentContext === href ? "page" : undefined} onClick={closeMenus}>
              {label}
            </Link>
          ))}
          <Link href={sectionHref("codesmash")} aria-current={sectionCurrent("codesmash")} onClick={closeMenus}>
            CODESMASH
          </Link>
          <div className={styles.projectGroup} ref={projectGroup}>
            <button
              ref={projectButton}
              type="button"
              className={styles.projectButton}
              aria-expanded={projectsOpen}
              aria-controls="portfolio-projects"
              data-current={projects.some(({ id }) => sectionCurrent(id))}
              onClick={() => setProjectsOpen(!projectsOpen)}
            >
              Projects <span aria-hidden="true" className={styles.chevron} />
            </button>
            <ul id="portfolio-projects" className={styles.projectLinks}>
              {projects.map(({ id, label }) => (
                <li key={id}>
                  <Link href={sectionHref(id)} aria-current={sectionCurrent(id)} onClick={closeMenus}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href={sectionHref("game-prototypes")} aria-current={sectionCurrent("game-prototypes")} onClick={closeMenus}>
            Game Prototypes
          </Link>
        </nav>
      </div>
    </header>
  );
}
