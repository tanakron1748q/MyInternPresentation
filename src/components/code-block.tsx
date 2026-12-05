import { Fragment, type ReactNode } from "react";
import { CopyCodeButton } from "./copy-code-button";
import styles from "./code-block.module.css";

export function CodeBlock({ caption, language, source, highlightLine, terminal }: {
  caption: string;
  language: string;
  source: string;
  highlightLine?: (line: string) => ReactNode;
  terminal?: boolean;
}) {
  return (
    <figure className={styles.editor}>
      <figcaption className={styles.editorCaption}>
        <span className={styles.editorTitle}>
          {terminal && <span className={styles.terminalIcon} aria-hidden="true">›_</span>}
          {caption}
        </span>
        <span className={styles.editorActions}>
          <span className={styles.editorLanguage}>{language}</span>
          <CopyCodeButton source={source} />
        </span>
      </figcaption>
      <pre><code>{source.split("\n").map((line, index) => (
        <Fragment key={index}>
          {index > 0 && "\n"}
          <span className={styles.codeLine}>
            <span className={styles.lineNumber} data-number={index + 1} aria-hidden="true" />
            <span className={styles.lineContent}>{highlightLine ? highlightLine(line) : line}</span>
          </span>
        </Fragment>
      ))}</code></pre>
    </figure>
  );
}
