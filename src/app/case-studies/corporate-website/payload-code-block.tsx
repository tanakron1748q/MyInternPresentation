import { Fragment, type ReactNode } from "react";
import styles from "./payload-example.module.css";

// These token patterns cover the syntax used by the three Payload examples.
const typescriptTokens = /("(?:\\.|[^"\\])*")|(\b(?:async|await|const|false|from|function|if|import|new|return|throw|undefined)\b)|(\b(?:Error|URL|string)\b)|(\b[$A-Z_a-z][$\w]*(?=\())/g;
const htmlAttributes = /("[^"]*")|([\w-]+(?=\s*=))/g;
const htmlTag = /^(<\/?)([\w-]+)(.*?)(\/?>)$/;

function highlight(source: string, pattern: RegExp, tokenClasses: string[]) {
  const parts: ReactNode[] = [];
  let cursor = 0;

  for (const match of source.matchAll(pattern)) {
    const offset = match.index;
    const tokenClass = tokenClasses[match.slice(1).findIndex((group) => group !== undefined)];
    parts.push(source.slice(cursor, offset));
    parts.push(<span key={offset} className={tokenClass}>{match[0]}</span>);
    cursor = offset + match[0].length;
  }

  parts.push(source.slice(cursor));
  return parts;
}

function highlightHtml(source: string) {
  return source.split(/(<\/?[\w-]+[^>]*>)/g).map((part, index) => {
    const tag = htmlTag.exec(part);
    if (!tag) return part;

    const [, opening, name, attributes, closing] = tag;
    return (
      <Fragment key={index}>
        <span className={styles.tokenPunctuation}>{opening}</span>
        <span className={styles.tokenTag}>{name}</span>
        {highlight(attributes, htmlAttributes, [styles.tokenString, styles.tokenAttribute])}
        <span className={styles.tokenPunctuation}>{closing}</span>
      </Fragment>
    );
  });
}

export function PayloadCodeBlock({
  source,
  filename,
  language,
}: {
  source: string;
  filename: string;
  language: "html" | "typescript";
}) {
  const code = language === "html"
    ? highlightHtml(source)
    : highlight(source, typescriptTokens, [
      styles.tokenString,
      styles.tokenKeyword,
      styles.tokenType,
      styles.tokenFunction,
    ]);

  return (
    <figure className={styles.editor}>
      <figcaption className={styles.editorCaption}>
        <span>{filename}</span>
        <span className={styles.editorLanguage}>{language === "html" ? "HTML" : "TypeScript"}</span>
      </figcaption>
      <pre><code>{code}</code></pre>
    </figure>
  );
}
