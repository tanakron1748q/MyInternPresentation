import { Fragment, type CSSProperties } from "react";
import { codeToTokensWithThemes, type BundledLanguage, type ThemeRegistrationRaw } from "shiki";
import dracula from "shiki/themes/dracula.mjs";
import { CopyCodeButton } from "./copy-code-button";
import styles from "./code-block.module.css";

const darkTheme: ThemeRegistrationRaw = {
  ...dracula,
  name: "portfolio-dracula",
  tokenColors: [
    ...(dracula.tokenColors ?? []),
    { scope: "string.unquoted.argument.shell", settings: { foreground: "#F8F8F2" } },
    { scope: "comment", settings: { foreground: "#929FC9" } },
  ],
};

// Use the Alucard palette with the same TextMate rules as Dracula.
const lightTheme: ThemeRegistrationRaw = {
  ...darkTheme,
  name: "portfolio-alucard",
  type: "light",
  colorReplacements: {
    "#f8f8f2": "#1F1F1F",
    "#6272a4": "#6C664B",
    "#929fc9": "#6C664B",
    "#ff5555": "#CB3A2A",
    "#ffb86c": "#A34D14",
    "#f1fa8c": "#846E15",
    "#e9f284": "#846E15",
    "#50fa7b": "#14710A",
    "#8be9fd": "#036A96",
    "#8be9fe": "#036A96",
    "#bd93f9": "#644AC9",
    "#ff79c6": "#A3144D",
  },
};

export async function CodeBlock({ language, source }: {
  language: BundledLanguage | "text";
  source: string;
}) {
  const lines = await codeToTokensWithThemes(source, {
    lang: language,
    themes: {
      light: lightTheme,
      dark: darkTheme,
    },
  });

  return (
    <figure className={`${styles.theme} mbs-2.5 flex min-inline-0 max-inline-full flex-col overflow-hidden rounded-xl border border-(--code-border) bg-(--code-surface) text-(--code-text)`}>
      <figcaption className={`${styles.header} flex items-center justify-between gap-2 border-be border-(--code-border) py-0.5 ps-(--code-gutter) pe-[calc(var(--code-gutter)-0.5rem)] text-(--code-muted)`} lang="en">
        <span>{language}</span>
        <CopyCodeButton source={source} />
      </figcaption>
      <pre className={`${styles.code} m-0 min-inline-0 max-h-[min(32rem,65svh)] overflow-auto px-(--code-gutter) pt-3.5 pb-4 whitespace-pre`} tabIndex={0} role="region" aria-label={`Code: ${language}`}>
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
