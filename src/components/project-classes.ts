import styles from "./project-page.module.css";

const cmsColumns = "grid grid-cols-2 gap-7.5 mbs-5.5 border-bs border-home-line pbs-4.5 portfolio-mobile:grid-cols-1 portfolio-mobile:gap-4";

export const projectClasses = {
  project: "border-bs border-home-line scroll-mbs-9.5",
  hero: "grid grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] items-center gap-[clamp(2rem,5vw,4.375rem)] pbs-[clamp(3.25rem,6vw,6.375rem)] pbe-[clamp(2.75rem,5vw,4.8125rem)] portfolio-mobile:grid-cols-1 portfolio-mobile:gap-7.5",
  heroTitle: "text-[clamp(2.35rem,1.9rem+1.3vw,3rem)] leading-[1.3] tracking-[-0.035em]",
  eyebrow: "mbe-2.5 text-[0.875rem] text-home-muted",
  heroFigure: "[&_img]:aspect-[2.37] [&_img]:object-cover [&_figcaption]:mbs-2 [&_figcaption]:text-[0.8125rem]",
  subtitle: "mbs-1.5 mbe-3.5 text-[clamp(1.375rem,1.15rem+0.5vw,1.625rem)] font-bold leading-[1.3]",
  intro: "max-inline-105 text-home-muted",
  heroLink: `inline-block mbs-5.75 py-0.5 text-portfolio-small font-semibold hover:decoration-2 ${styles.heroLink}`,
  demoFrame: "rounded-portfolio-control border border-home-line bg-[#f8f8f8]",
  heroLinks: "flex flex-wrap gap-x-5 gap-y-2 mbs-5.75 [&>a]:mbs-0",
  projectScreenshot: "[&_img]:block [&_img]:w-full [&_img]:h-auto [&_img]:rounded-[0.4375rem] [&_img]:border [&_img]:border-home-line [&_figcaption]:mbs-2 [&_figcaption]:text-home-muted",
  section: "border-bs border-home-line scroll-mbs-9.5 pbs-10.25 pbe-11.5 [&_h2]:text-portfolio-heading [&_h2]:tracking-[-0.025em] [&_h3:not(.text-portfolio-heading)]:text-[1.0625rem]",
  sectionTitle: "text-portfolio-heading tracking-[-0.025em]",
  sectionIntro: "max-inline-[49.375rem] mbs-2.5 text-home-muted",
  flow: "grid grid-cols-3 gap-7.5 my-5.75 list-none p-0 portfolio-mobile:grid-cols-1 portfolio-mobile:gap-4 [&_h4]:text-[1.0625rem]",
  flowItem: "relative rounded-[0.4375rem] border border-home-line bg-[#f8f8f8] px-4 py-3.25 [&_p]:mbs-0.75 [&_p]:text-[0.875rem] [&_p]:text-home-muted",
  flowArrow: "absolute inset-bs-1/2 -inset-s-6.5 -translate-y-1/2 text-home-muted portfolio-mobile:hidden",
  example: "border-s-3 border-(color:--primary) bg-(color:--accent-wash) px-4 py-3 [&_h4]:text-[1.0625rem] [&_p]:mbs-1 [&_p]:text-portfolio-small [&_p]:text-home-muted",
  cmsColumns,
  cmsDetails: `${cmsColumns} [&_p]:mbs-1 [&_p]:text-portfolio-small [&_p]:text-home-muted`,
  developmentWork: "grid grid-cols-2 gap-x-[clamp(1.5rem,4vw,3rem)] gap-y-4 max-inline-248 portfolio-mobile:grid-cols-1 portfolio-mobile:gap-4 [&_p]:mbs-1.5 [&_p]:text-home-muted",
  developmentDescription: "max-inline-192 ps-3.5 border-s-2 border-home-line text-home-muted",
  problemWriteup: "grid grid-cols-3 gap-[clamp(1rem,3vw,2rem)] portfolio-mobile:grid-cols-1 [&_h4]:text-[1.0625rem] [&_p]:mbs-1.5 [&_p]:text-home-muted",
};
