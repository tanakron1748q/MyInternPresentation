import { Fragment, type ReactNode } from "react";
import { CodeBlock } from "@/components/code-block";
import styles from "@/components/code-block.module.css";

// These token patterns cover the syntax used by the three Payload examples.
const typescriptTokens = /("(?:\\.|[^"\\])*")|(\b(?:async|await|const|from|function|if|import|new|return|throw)\b)|(\b(?:false|undefined)\b)|(\b(?:Error|URL|string)\b)|(\b[$A-Z_a-z][$\w]*(?=\())/g;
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
        {opening}
        <span className={styles.tokenTag}>{name}</span>
        {highlight(attributes, htmlAttributes, [styles.tokenString, styles.tokenAttribute])}
        {closing}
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
  const highlightLine = language === "html"
    ? highlightHtml
    : (line: string) => highlight(line, typescriptTokens, [
      styles.tokenString,
      styles.tokenKeyword,
      styles.tokenLiteral,
      styles.tokenType,
      styles.tokenFunction,
    ]);

  return (
    <CodeBlock
      caption={filename}
      language={language === "html" ? "HTML" : "TypeScript"}
      source={source}
      highlightLine={highlightLine}
    />
  );
}
