"use client";

import { useEffect, useState } from "react";
import styles from "./code-block.module.css";

export function CopyCodeButton({ source }: { source: string }) {
  const [label, setLabel] = useState("Copy");

  useEffect(() => {
    if (label === "Copy") return;
    const timer = window.setTimeout(() => setLabel("Copy"), 2500);
    return () => window.clearTimeout(timer);
  }, [label]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(source);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }
  }

  return (
    <button type="button" className={styles.copyButton} lang="en" onClick={copyCode}>
      <span className={styles.copyIcon} aria-hidden="true" />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
