"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./prototypes.module.css";

export function PrototypePlayer({ id, title }: { id: string; title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const gamePath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/prototypes/${id}`;
  const gameUrl = `${gamePath}/index.html`;

  return (
    <div className={isOpen ? styles.openPlayer : undefined}>
      {!isOpen && (
        <Image
          className={styles.preview}
          src={`${gamePath}/preview.webp`}
          alt={`ภาพขณะเล่น ${title}`}
          width={1120}
          height={630}
          unoptimized
        />
      )}
      <div className={styles.actions}>
        <button
          type="button"
          aria-label={`${isOpen ? "ปิดเกม" : "เล่นในหน้านี้"} ${title}`}
          aria-expanded={isOpen}
          aria-controls={`${id}-player`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "ปิดเกม" : "เล่นในหน้านี้"}
        </button>
        <a href={gameUrl} target="_blank" rel="noopener noreferrer" aria-label={`เปิด ${title} ในแท็บใหม่`}>
          เปิดเกมในแท็บใหม่
        </a>
      </div>
      <div id={`${id}-player`} hidden={!isOpen}>
        {isOpen && <iframe className={styles.frame} src={gameUrl} title={title} />}
      </div>
    </div>
  );
}
