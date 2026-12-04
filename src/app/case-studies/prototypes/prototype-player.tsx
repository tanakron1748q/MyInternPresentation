"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import styles from "./prototypes.module.css";

type Prototype = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  controls: string;
};

export function PrototypePlayer({ games }: { games: readonly Prototype[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const playButton = useRef<HTMLButtonElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const gameLink = useRef<HTMLAnchorElement>(null);

  function selectGame(index: number) {
    if (index === selectedIndex) return;
    setSelectedIndex(index);
    setIsPlaying(false);
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index - 1 + games.length) % games.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % games.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = games.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectGame(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  function openGame() {
    setCanFullscreen(document.fullscreenEnabled);
    setIsPlaying(true);
  }

  async function toggleFullscreen() {
    if (!player.current) return;
    try {
      if (document.fullscreenElement === player.current) {
        await document.exitFullscreen();
      } else {
        await player.current.requestFullscreen();
      }
    } catch {
      setCanFullscreen(false);
      gameLink.current?.focus();
    }
  }

  function closeGame() {
    if (document.fullscreenElement === player.current) void document.exitFullscreen();
    setIsPlaying(false);
    requestAnimationFrame(() => playButton.current?.focus({ preventScroll: true }));
  }

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="เลือกเกมต้นแบบ">
        {games.map(({ id, shortTitle }, index) => (
          <button
            key={id}
            ref={(element) => { tabs.current[index] = element; }}
            id={`${id}-tab`}
            type="button"
            role="tab"
            aria-controls={`${id}-panel`}
            aria-selected={index === selectedIndex}
            tabIndex={index === selectedIndex ? 0 : -1}
            onClick={() => selectGame(index)}
            onKeyDown={(event) => handleTabKey(event, index)}
          >
            {shortTitle}
          </button>
        ))}
      </div>

      {games.map(({ id, title, shortTitle, description, controls }, index) => {
        const selected = index === selectedIndex;
        const gamePath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/prototypes/${id}`;
        const gameUrl = `${gamePath}/index.html`;

        return (
          <section key={id} id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab`} hidden={!selected}>
            {selected && (
              <div className={styles.panel}>
                <div className={styles.copy}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <p id={`${id}-controls`} className={styles.controls}>{controls}</p>
                </div>
                <div ref={player} className={styles.player}>
                  <div className={styles.screen}>
                    {isPlaying ? (
                      <iframe
                        className={styles.frame}
                        src={gameUrl}
                        title={title}
                        onLoad={(event) => {
                          if (document.activeElement === document.body) event.currentTarget.focus({ preventScroll: true });
                        }}
                      />
                    ) : (
                      <button
                        ref={playButton}
                        type="button"
                        className={styles.poster}
                        aria-describedby={`${id}-controls`}
                        onClick={openGame}
                      >
                        <Image
                          className={styles.preview}
                          src={`${gamePath}/preview.webp`}
                          alt=""
                          width={1120}
                          height={630}
                          unoptimized
                        />
                        <span className={styles.play}><span aria-hidden="true" />เล่น {shortTitle}</span>
                      </button>
                    )}
                  </div>
                  <div className={styles.actions} role="group" aria-label="ตัวควบคุมเกม">
                    {isPlaying && canFullscreen && (
                      <button className={styles.action} type="button" onClick={toggleFullscreen}>
                        <span className={styles.enterFullscreen}>
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" /></svg>
                          เต็มจอ
                        </span>
                        <span className={styles.exitFullscreen}>
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5" /></svg>
                          ออกจากเต็มจอ
                        </span>
                      </button>
                    )}
                    <a className={styles.action} ref={gameLink} href={gameUrl} target="_blank" rel="noopener noreferrer" aria-label={`เปิด ${title} ในแท็บใหม่`}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6m0-6-8 8m8 0v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></svg>
                      เปิดในแท็บใหม่
                    </a>
                    {isPlaying && (
                      <button className={`${styles.action} ${styles.closeAction}`} type="button" onClick={closeGame}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
                        ปิดเกม
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
