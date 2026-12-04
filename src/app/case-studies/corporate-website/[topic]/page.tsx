import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudy, caseStudyTopicHref } from "../content";
import { TopicIllustration } from "./topic-illustration";
import styles from "./topic.module.css";

export const dynamicParams = false;

type TopicPageProps = {
  params: Promise<{ topic: string }>;
};

const contentsHref = `${caseStudy.href}#case-topics`;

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
  const sections = [
    { heading: "ปัญหา", text: entry.problem },
    { heading: "วิธีที่ผมใช้", text: entry.approach },
    { heading: "ผลลัพธ์", text: entry.outcome },
  ];

  return (
    <main className={styles.page}>
      <article className={`container ${styles.article}`}>
        <Link className={styles.returnLink} href={contentsHref}>
          <span aria-hidden="true">←</span> กลับไปที่ปัญหาทั้งหมด
        </Link>

        <header className={styles.header}>
          <p className={styles.topicName}>{entry.title}</p>
          <h1>{entry.heading}</h1>
          <p className={styles.lead}>{entry.summary}</p>
        </header>

        <div className={styles.body}>
          <div className={styles.copy}>
            {sections.map(({ heading, text }) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
          </div>
          <TopicIllustration topic={entry.id} />
        </div>

        <footer className={styles.footer}>
          <span>กรณีศึกษา CODESMASH</span>
          {nextTopic ? (
            <Link href={caseStudyTopicHref(nextTopic.id)}>
              เรื่องถัดไป · {nextTopic.title} <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <Link href={contentsHref}>
              ดูปัญหาทั้งหมด <span aria-hidden="true">→</span>
            </Link>
          )}
        </footer>
      </article>
    </main>
  );
}
