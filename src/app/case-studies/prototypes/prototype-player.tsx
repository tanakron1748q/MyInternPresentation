"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import styles from "./prototypes.module.css";

const tab = "min-h-13 cursor-pointer border-0 border-be-3 border-transparent bg-transparent px-1.5 py-2.5 text-[clamp(0.8125rem,0.75rem+0.3vw,1rem)] leading-tight font-semibold text-home-muted [font-family:inherit] [&+button]:border-s [&+button]:border-s-(--home-line)";
const playerAction = "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[0.3125rem] border-0 bg-transparent px-[clamp(0.375rem,1vw,0.75rem)] text-[clamp(0.8125rem,0.76rem+0.25vw,0.9375rem)] leading-[inherit] font-semibold whitespace-nowrap no-underline [font-family:inherit] hover:bg-[#303030]";
const screen = "relative aspect-video min-h-96 w-full overflow-hidden rounded-[0.625rem] border border-(--home-ink) bg-(--home-ink) [@media(max-width:52rem)]:aspect-auto [@media(22.5rem<width<=52rem)]:h-[clamp(26rem,58svh,30rem)] [@media(max-width:22.5rem)]:h-124";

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
  const closeButton = useRef<HTMLButtonElement>(null);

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
      closeButton.current?.focus();
    }
  }

  function closeGame() {
    if (document.fullscreenElement === player.current) void document.exitFullscreen();
    setIsPlaying(false);
    requestAnimationFrame(() => playButton.current?.focus({ preventScroll: true }));
  }

  return (
    <>
      <div className={`${styles.tabs} grid grid-cols-3 border-y border-home-line bg-(--home-wash)`} role="tablist" aria-label="เลือกเกมต้นแบบ">
        {games.map(({ id, shortTitle }, index) => (
          <button
            key={id}
            ref={(element) => { tabs.current[index] = element; }}
            id={`${id}-tab`}
            type="button"
            className={tab}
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
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2.15fr)] [align-items:start] gap-[clamp(1.25rem,3.25vw,3rem)] pbs-7 pbe-3.5 [@media(max-width:52rem)]:grid-cols-1 [@media(max-width:52rem)]:pbs-5">
                <div className={styles.copy}>
                  <h3 className="text-[clamp(1.625rem,1.2rem+1vw,2.25rem)] leading-[1.22] tracking-[-0.025em]">{title}</h3>
                  <p className="mbs-3 text-home-muted">{description}</p>
                  <p id={`${id}-controls`} className="mbs-5 border-s-2 border-home-line ps-3 text-portfolio-small text-(--home-ink) [@media(max-width:52rem)]:mbs-3">{controls}</p>
                </div>
                <div ref={player} className={styles.player}>
                  <div className={`${styles.screen} ${screen}`} data-playing={isPlaying}>
                    {isPlaying ? (
                      <iframe
                        className="absolute inset-0 block size-full border-0"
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
                        className={`${styles.poster} absolute inset-0 grid size-full cursor-pointer place-items-center border-0 bg-transparent p-4 [font:inherit]`}
                        aria-describedby={`${id}-controls`}
                        onClick={openGame}
                      >
                        <Image
                          className="pointer-events-none absolute inset-0 size-full object-cover"
                          src={`${gamePath}/preview.webp`}
                          alt=""
                          width={1120}
                          height={630}
                          unoptimized
                        />
                        <span className={`${styles.play} z-1 inline-flex items-center gap-2.5 rounded-[100vmax] border border-white bg-[rgb(18_18_18/90%)] px-4 py-2.5 text-portfolio-small leading-tight font-bold text-white`}><span aria-hidden="true" />เล่น {shortTitle}</span>
                      </button>
                    )}
                  </div>
                  {isPlaying && (
                    <div className={`${styles.actions} flex flex-wrap items-center justify-end gap-0.5 rounded-b-[0.625rem] border-bs border-[#393939] bg-[#171717] px-2 py-1`} role="group" aria-label="ตัวควบคุมเกม">
                      {canFullscreen && (
                        <button className={`${styles.action} ${playerAction} text-[#f6f6f6]`} type="button" onClick={toggleFullscreen}>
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
                      <button ref={closeButton} className={`${styles.action} ${playerAction} text-[#c4c4c4]`} type="button" onClick={closeGame}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
                        ปิดเกม
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
