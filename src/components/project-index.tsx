"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";
import { portfolioProjects } from "./portfolio-projects";

const controlClass = "grid size-10 shrink-0 cursor-pointer place-items-center rounded-portfolio-control border border-home-line bg-white text-lg text-(--accent) enabled:hover:bg-(--accent-wash) disabled:cursor-default disabled:text-home-muted disabled:opacity-45";
const fadeClass = "pointer-events-none absolute inset-y-0 w-[clamp(1.5rem,2.25vw,2rem)] from-white/85 to-transparent";
const edgeTolerance = 1;
const dragThreshold = 5;

function getScrollStops(element: HTMLUListElement) {
  const end = Math.max(0, element.scrollWidth - element.clientWidth);
  const stops = [0];

  for (const child of element.children) {
    if (!(child instanceof HTMLElement)) continue;
    const target = Math.min(child.offsetLeft, end);
    if (target - stops[stops.length - 1] > edgeTolerance) stops.push(target);
  }

  return stops;
}

function nearestStop(stops: number[], position: number) {
  const next = stops.findIndex((stop) => stop >= position);
  if (next === -1) return stops.length - 1;
  return next > 0 && position - stops[next - 1] < stops[next] - position ? next - 1 : next;
}

export function ProjectIndex() {
  const list = useRef<HTMLUListElement>(null);
  const stops = useRef([0]);
  const requestedStop = useRef<number | null>(null);
  const drag = useRef<{ pointerId: number; originX: number; originScroll: number; moved: boolean } | null>(null);
  const ignoreClick = useRef(false);
  const [position, setPosition] = useState({ current: 0, count: 1, atStart: true, atEnd: true });

  useEffect(() => {
    const element = list.current;
    if (!element) return;

    const updatePosition = () => {
      const left = element.scrollLeft;
      const count = stops.current.length;
      const current = nearestStop(stops.current, left);
      const atStart = left <= edgeTolerance;
      const atEnd = left >= stops.current[count - 1] - edgeTolerance;

      const pending = requestedStop.current;
      if (pending !== null && Math.abs(left - stops.current[pending]) <= edgeTolerance) {
        requestedStop.current = null;
      }

      setPosition((previous) => (
        previous.current === current && previous.count === count && previous.atStart === atStart && previous.atEnd === atEnd
          ? previous
          : { current, count, atStart, atEnd }
      ));
    };

    const measure = () => {
      stops.current = getScrollStops(element);
      requestedStop.current = null;
      updatePosition();
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(element);
    element.addEventListener("scroll", updatePosition, { passive: true });

    return () => {
      resizeObserver.disconnect();
      element.removeEventListener("scroll", updatePosition);
    };
  }, []);

  function scrollToStop(index: number) {
    const element = list.current;
    if (!element) return;

    const target = Math.max(0, Math.min(stops.current.length - 1, index));
    const left = stops.current[target];
    requestedStop.current = Math.abs(element.scrollLeft - left) > edgeTolerance ? target : null;
    element.scrollTo({ left });
  }

  function scrollProjects(direction: -1 | 1) {
    const element = list.current;
    if (!element) return;
    const current = requestedStop.current ?? nearestStop(stops.current, element.scrollLeft);
    scrollToStop(current + direction);
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    requestedStop.current = null;
    ignoreClick.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    drag.current = {
      pointerId: event.pointerId,
      originX: event.clientX,
      originScroll: event.currentTarget.scrollLeft,
      moved: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLUListElement>) {
    const pointer = drag.current;
    if (!pointer || pointer.pointerId !== event.pointerId) return;

    const element = event.currentTarget;
    const distance = event.clientX - pointer.originX;
    if (!pointer.moved) {
      if (Math.abs(distance) < dragThreshold) return;
      pointer.moved = true;
      ignoreClick.current = true;
      element.setPointerCapture(event.pointerId);
      element.dataset.dragging = "true";
    }

    element.scrollTo({ left: pointer.originScroll - distance, behavior: "instant" });
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    const pointer = drag.current;
    if (!pointer || pointer.pointerId !== event.pointerId) return;

    drag.current = null;
    if (!pointer.moved) return;

    const element = event.currentTarget;
    const target = nearestStop(stops.current, element.scrollLeft);
    delete element.dataset.dragging;
    scrollToStop(target);
  }

  function preventDragClick(event: MouseEvent<HTMLUListElement>) {
    if (!ignoreClick.current || event.detail === 0) return;
    ignoreClick.current = false;
    event.preventDefault();
  }

  return (
    <section id="project-index" tabIndex={-1} aria-labelledby="project-index-title" className="border-bs border-home-line py-[clamp(1.25rem,3vw,2.25rem)]">
      <div className="flex items-center justify-between gap-3">
        <h2 id="project-index-title" className="text-portfolio-heading tracking-[-0.025em]">โปรเจกต์ฝึกงาน</h2>
        <div className="flex gap-2">
          <button type="button" aria-label="เลื่อนไปยังโปรเจกต์ก่อนหน้า" aria-controls="project-index-list" disabled={position.atStart} className={controlClass} onClick={() => scrollProjects(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="เลื่อนไปยังโปรเจกต์ถัดไป" aria-controls="project-index-list" disabled={position.atEnd} className={controlClass} onClick={() => scrollProjects(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div className="relative mbs-4">
        <ul
          ref={list}
          id="project-index-list"
          role="list"
          className="project-index-list relative m-0 grid list-none auto-cols-[29%] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain p-0 max-[55rem]:auto-cols-[43%] max-[35rem]:auto-cols-[82%]"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onPointerLeave={(event) => { if (!drag.current?.moved) endDrag(event); }}
          onWheel={() => { requestedStop.current = null; }}
          onKeyDown={() => { requestedStop.current = null; }}
          onClickCapture={preventDragClick}
        >
          {portfolioProjects.map(({ id, label, description }) => (
            <li key={id} className="min-w-0 snap-start">
              <a draggable={false} href={`#${id}`} className="flex h-full min-h-[5.625rem] items-center justify-between gap-3 rounded-portfolio-control border border-[#e7e4e3] bg-white px-4 py-2.5 text-(--home-ink)! no-underline hover:border-(--accent) hover:text-(--accent)! focus-visible:outline-offset-[-4px]!">
                <div className="min-w-0">
                  <h3 className="text-(length:--text-body)">{label}</h3>
                  <p className="mbs-1 text-portfolio-small text-home-muted">{description}</p>
                </div>
                <span aria-hidden="true" className="text-(--accent)">↓</span>
              </a>
            </li>
          ))}
        </ul>
        {!position.atStart && <span aria-hidden="true" className={`${fadeClass} left-0 bg-linear-to-r`} />}
        {!position.atEnd && <span aria-hidden="true" className={`${fadeClass} right-0 bg-linear-to-l`} />}
      </div>

      <div role="group" aria-label="ตำแหน่งแถบโปรเจกต์" className="mbs-2 flex min-h-8 justify-center">
        {position.count > 1 && Array.from({ length: position.count }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`ไปยังตำแหน่ง ${index + 1} จาก ${position.count}`}
            aria-current={position.current === index ? "step" : undefined}
            aria-controls="project-index-list"
            className="group grid h-8 w-4 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 aria-[current=step]:w-6"
            onClick={() => scrollToStop(index)}
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#b9afad] group-hover:bg-(--accent) group-aria-[current=step]:w-3.5 group-aria-[current=step]:bg-(--accent)" />
          </button>
        ))}
      </div>
    </section>
  );
}
