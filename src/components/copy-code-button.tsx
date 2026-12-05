"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./code-block.module.css";

const labels = { idle: "Copy code", copied: "Copied", failed: "Copy failed" } as const;
const icons = { idle: styles.copyIcon, copied: styles.checkIcon, failed: styles.errorIcon };

export function CopyCodeButton({ source }: { source: string }) {
  const [status, setStatus] = useState<keyof typeof labels>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(source);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <>
      <button
        type="button"
        className={styles.copyButton}
        data-status={status}
        aria-label={labels.idle}
        title={labels[status]}
        onClick={copyCode}
      >
        <span className={icons[status]} aria-hidden="true" />
      </button>
      <span className={styles.copyStatus} role="status">{status === "idle" ? "" : labels[status]}</span>
    </>
  );
}
