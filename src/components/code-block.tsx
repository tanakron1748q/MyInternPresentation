import type { ReactNode } from "react";
import styles from "./code-block.module.css";

export function CodeBlock({ caption, language, children }: {
  caption: string;
  language: string;
  children: ReactNode;
}) {
  return (
    <figure className={styles.editor}>
      <figcaption className={styles.editorCaption}>
        <span>{caption}</span>
        <span className={styles.editorLanguage}>{language}</span>
      </figcaption>
      <pre><code>{children}</code></pre>
    </figure>
  );
}
