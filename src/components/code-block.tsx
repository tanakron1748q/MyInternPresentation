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

export async function CodeBlock({ language, source, filename }: {
  language: BundledLanguage | "text";
  source: string;
  filename?: string;
}) {
  const lines = await codeToTokensWithThemes(source, {
    lang: language,
    themes: {
      light: lightTheme,
      dark: darkTheme,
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
