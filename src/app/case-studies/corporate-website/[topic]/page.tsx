import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudy, caseStudyTopicHref } from "../content";
import { TopicContent } from "../topic-content";
import styles from "./topic.module.css";

export const dynamicParams = false;

type TopicPageProps = {
  params: Promise<{ topic: string }>;
};

const topicLink = "inline-flex min-h-11 items-center gap-[0.45rem]";
const contentsHref = "/#problems";

export function generateStaticParams() {
  return caseStudy.topics.map(({ id }) => ({ topic: id }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { topic } = await params;
  const entry = caseStudy.topics.find(({ id }) => id === topic);

  if (!entry) notFound();

  return {
    title: `${entry.title} · CODESMASH`,
    description: entry.summary,
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { topic } = await params;
  const index = caseStudy.topics.findIndex(({ id }) => id === topic);
  const entry = caseStudy.topics[index];

  if (!entry) notFound();

  const nextTopic = caseStudy.topics[index + 1];

  return (
    <main className={`${styles.page} min-h-screen bg-white text-[#151515]`}>
      <article className="site-container pbs-[clamp(2rem,5vw,4.375rem)] pbe-14">
        <Link className={`${topicLink} text-portfolio-small text-[#555]!`} href={contentsHref}>
          <span aria-hidden="true">←</span> กลับไปที่ปัญหาทั้งหมด
        </Link>

        <header className="mbs-4.5 mbe-[clamp(1.75rem,4vw,2.625rem)] border-be border-[#dadada] pbe-[clamp(1.25rem,3vw,1.875rem)]" data-page-intro>
          <p className="text-portfolio-small text-[#555]">{entry.title}</p>
          <h1 className="mbs-1.5 mbe-2.5 text-[clamp(2rem,1.65rem+1vw,2.5rem)]">{entry.heading}</h1>
          <p className="max-inline-184 text-[#555]">{entry.summary}</p>
        </header>

        <TopicContent topic={entry} />

        <footer className="mbs-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 border-bs border-[#dadada] pbs-2 text-portfolio-small text-[#555]">
          <span>กรณีศึกษา CODESMASH</span>
          {nextTopic ? (
            <Link className={topicLink} href={caseStudyTopicHref(nextTopic.id)}>
              เรื่องถัดไป · {nextTopic.title} <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <Link className={topicLink} href={contentsHref}>
              ดูปัญหาทั้งหมด <span aria-hidden="true">→</span>
            </Link>
          )}
        </footer>
      </article>
    </main>
  );
}
