"use client";

import { useEffect, useRef, useState } from "react";

const labels = { idle: "Copy code", copied: "Copied", failed: "Copy failed" } as const;
const icons = {
  idle: "code-copy-icon",
  copied: "code-copy-check",
  failed: "code-copy-error",
};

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
        className="code-copy-button inline-flex min-h-9 min-w-9 flex-none cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-0 [color:inherit] [font:inherit] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
        data-status={status}
        aria-label={labels.idle}
        title={labels[status]}
        onClick={copyCode}
      >
        <span className={icons[status]} aria-hidden="true" />
      </button>
      <span className="absolute size-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]" role="status">{status === "idle" ? "" : labels[status]}</span>
    </>
  );
}
