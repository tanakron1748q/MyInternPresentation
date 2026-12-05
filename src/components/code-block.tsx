import { Fragment, type CSSProperties } from "react";
import { codeToTokensWithThemes, type BundledLanguage } from "shiki";
import { CopyCodeButton } from "./copy-code-button";
import styles from "./code-block.module.css";

export async function CodeBlock({ language, source, filename }: {
  language: BundledLanguage | "text";
  source: string;
  filename?: string;
}) {
  const lines = await codeToTokensWithThemes(source, {
    lang: language,
    themes: {
      light: "github-light",
      dark: "github-dark-high-contrast",
    },
  });

  return (
    <figure className={styles.block}>
      <figcaption className={styles.header} lang="en">
        <span className={styles.metadata}>
          <span>{language}</span>
          {filename && <span className={styles.filename} title={filename}>{filename}</span>}
        </span>
        <CopyCodeButton source={source} />
      </figcaption>
      <pre className={styles.code} tabIndex={0} role="region" aria-label={`Code: ${filename ?? language}`}>
        <code>{lines.map((tokens, index) => (
          <Fragment key={index}>
            {index > 0 && "\n"}
            {tokens.map(({ content, offset, variants }) => (
              <span key={offset} style={{
                "--token-light": variants.light.color,
                "--token-dark": variants.dark.color,
              } as CSSProperties}>{content}</span>
            ))}
          </Fragment>
        ))}</code>
      </pre>
    </figure>
  );
}
