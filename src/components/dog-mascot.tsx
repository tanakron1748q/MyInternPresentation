"use client";

import { useEffect, useRef } from "react";

const cell = 264;
const pounceDuration = 300;
const pounceRadius = 98;
const rearmRadius = 160;
const idleDelay = 1200;
const idleDuration = 2240;
const greetingDuration = 930;
const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const sheets = {
  looks:   { start: 0,   columns: 18, rows: 16 },
  hang:    { start: 288, columns: 12, rows: 14 },
  motion:  { start: 450, columns: 12, rows: 11 },
  pet:     { start: 582, columns: 12, rows: 9 },
  preview: { start: 0,   columns: 4,  rows: 5 },
} as const;

type AnimationSheet = Exclude<keyof typeof sheets, "preview">;
type SpriteFrame = {
  sheet: AnimationSheet;
  index: number;
  previewIndex: number;
  size: number;
  mirror: boolean;
  mirrorPreview: boolean;
};

// The atlas is packed in reading order. Pose geometry uses a 264-unit square.
const poses = {
  sit:    { start: 0,   size: 108, anchor: [132, 250], bounds: [34, 25, 177, 230] },
  alert:  { start: 96,  size: 108, anchor: [132, 250], bounds: [30, 25, 204, 230] },
  idle:   { start: 192, size: 108, anchor: [132, 250], bounds: [30, 28, 204, 227] },
  hang:   { start: 288, size: 174, anchor: [132, 33],  bounds: [56, 20, 155, 242] },
  pounce: { start: 450, size: 132, anchor: [32, 70],   bounds: [19, 0, 225, 264] },
  fall:   { start: 486, size: 124, anchor: [132, 130], bounds: [19, 10, 226, 240] },
  land:   { start: 510, size: 117, anchor: [132, 250], bounds: [9, 108, 246, 147] },
  run:    { start: 534, size: 117, anchor: [132, 250], bounds: [7, 83, 250, 172] },
  nuzzle: { start: 582, size: 108, anchor: [132, 250], bounds: [30, 25, 189, 230] },
  paw:    { start: 636, size: 108, anchor: [132, 250], bounds: [25, 24, 198, 231] },
} as const;

type Pose = Exclude<keyof typeof poses, "idle" | "alert">;

type Point = { x: number; y: number };
type PointerPosition = Point & { time: number; velocity: number };

type Grab = {
  pointerId: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  time: number;
  velocity: number;
  lifted: boolean;
};

function previewFrame(artwork: keyof typeof poses, frame: number) {
  switch (artwork) {
    case "sit":
    case "alert": {
      const gaze = Math.floor(frame / 6);
      return gaze >= 12 ? 2 : gaze % 4 < 2 ? 1 : 0;
    }
    case "hang":
      return 4 + (frame < 54 ? 0 : frame < 108 ? 1 : 2);
    case "pounce":
      return 12 + Math.floor(frame % 18 / 6);
    case "fall":
      return 7;
    case "land":
      return 15;
    case "run":
      return 8 + Math.floor(frame % 24 / 6);
    case "nuzzle":
    case "paw":
      return frame >= 12 && frame < 44 ? 3 : 1;
    case "idle":
      return 16 + Math.floor(frame % 24 / 6);
  }
}

export function DogMascot() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const spriteRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const button = buttonRef.current!;
    const sprite = spriteRef.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const { signal } = events;
    const floor = () => window.innerHeight - (window.innerWidth < 600 ? 22 : 30);
    const home = () => document.documentElement.clientWidth -
      Math.min(144, Math.max(55, window.innerWidth * 0.105));
    const withinScreen = (x: number) =>
      Math.min(document.documentElement.clientWidth - 40, Math.max(40, x));

    let x = home();
    let y = floor();
    let pose: Pose = "sit";
    let gaze = 5;
    let grab: Grab | null = null;
    let skipClick = false;
    let frameRequest = 0;
    let phaseStart = performance.now();
    let lastFrame = phaseStart;
    let liftMomentum = 0;
    let dropMomentum = 0;
    let fallStartY = 0;
    let fallStartX = 0;
    let mouse: PointerPosition | null = null;
    let pounceTarget: Point = { x, y };
    let pounceArmed = true;
    let lowReleaseArmed = false;
    let highSince: number | null = null;
    let idleTimer: number | undefined;
    let idleSince: number | null = null;
    let lastPaintedIdleFrame = -1;
    let lastPet = -Infinity;
    let latestSprite: SpriteFrame | undefined;
    let displayedSheet: keyof typeof sheets | undefined;
    const requestedSheets = new Set<AnimationSheet>();
    const readySheets = new Set<AnimationSheet>();

    function drawSprite(frame: SpriteFrame) {
      const isReady = readySheets.has(frame.sheet);
      const sheet = isReady ? frame.sheet : "preview";
      const { start, columns, rows } = sheets[sheet];
      const index = isReady ? frame.index - start : frame.previewIndex;
      if (displayedSheet !== sheet) {
        sprite.style.backgroundImage = `url("${assetBase}/portfolio-dog-${sheet}.webp")`;
        sprite.style.backgroundSize = `${columns * 100}% ${rows * 100}%`;
        displayedSheet = sheet;
      }
      sprite.style.backgroundPosition = `${-(index % columns) * frame.size}px ${-Math.floor(index / columns) * frame.size}px`;
      sprite.style.transform = (isReady ? frame.mirror : frame.mirrorPreview) ? "scaleX(-1)" : "";
    }

    function loadSheet(sheet: AnimationSheet) {
      if (requestedSheets.has(sheet)) return;
      requestedSheets.add(sheet);
      const image = new Image();
      image.src = `${assetBase}/portfolio-dog-${sheet}.webp`;
      void image.decode().then(() => {
        if (signal.aborted) return;
        readySheets.add(sheet);
        if (latestSprite?.sheet === sheet) drawSprite(latestSprite);
      }, () => {
        // The preview remains available if this sheet cannot load.
      });
    }

    function paint(frame: number, artwork: keyof typeof poses = pose, mirror = false) {
      const { start, size, anchor, bounds } = poses[artwork];
      const scale = (size / cell) * (window.innerWidth < 600 ? 0.76 : 1);
      const [anchorX, anchorY] = artwork === "pounce" && frame >= 18 ? [cell - anchor[0], anchor[1]] : anchor;
      const [originalLeft, top, width, height] = bounds;
      const left = mirror ? cell - originalLeft - width : originalLeft;
      const frameSize = cell * scale;
      const index = start + frame;
      const sheet = index >= sheets.pet.start ? "pet" :
        index >= sheets.motion.start ? "motion" : index >= sheets.hang.start ? "hang" : "looks";

      button.dataset.pose = pose;
      button.toggleAttribute("data-following-mouse", pose === "hang" && !grab);
      button.toggleAttribute("data-idle", artwork === "idle");
      button.style.translate = `${x + (left - anchorX) * scale}px ${y + (top - anchorY) * scale}px`;
      button.style.width = `${width * scale}px`;
      button.style.height = `${height * scale}px`;
      sprite.style.width = sprite.style.height = `${frameSize}px`;
      sprite.style.left = `${-left * scale}px`;
      sprite.style.top = `${-top * scale}px`;
      latestSprite = {
        sheet,
        index,
        previewIndex: previewFrame(artwork, frame),
        size: frameSize,
        mirror,
        mirrorPreview: mirror || (artwork === "pounce" && frame >= 18) ||
          (artwork === "run" && frame >= 24) || (artwork === "idle" && frame >= 48),
      };
      drawSprite(latestSprite);
      loadSheet(sheet);
    }

    function queueIdle() {
      window.clearTimeout(idleTimer);
      if (motion.matches) return;
      idleTimer = window.setTimeout(() => {
        if (pose !== "sit" || grab) return;
        idleSince = performance.now();
        lastPaintedIdleFrame = -1;
        scheduleFrame();
      }, idleDelay);
    }

    function sit() {
      pose = "sit";
      idleSince = null;
      x = home();
      y = floor();
      paint(gaze * 6);
      queueIdle();
    }

    function scheduleFrame() {
      if (!frameRequest) frameRequest = requestAnimationFrame(tick);
    }

    function setPose(next: Pose, now = performance.now()) {
      window.clearTimeout(idleTimer);
      idleSince = null;
      pose = next;
      phaseStart = lastFrame = now;
      scheduleFrame();
    }

    function fall(velocity = 0) {
      fallStartX = x;
      fallStartY = y + 34;
      dropMomentum = Math.max(-440, Math.min(440, velocity * 440));
      setPose("fall");
    }

    function followMouse(now: number) {
      if (!mouse) return false;
      const lowReleaseLine = window.innerHeight * 0.8;
      lowReleaseArmed ||= mouse.y < lowReleaseLine - 20;
      highSince = mouse.y <= window.innerHeight / 3 ? (highSince ?? now) : null;
      x = mouse.x;
      y = mouse.y;
      return !(lowReleaseArmed && y >= lowReleaseLine) &&
        (highSince === null || now - highSince < 500);
    }

    function tick(now: number) {
      frameRequest = 0;
      const elapsed = Math.max(0, now - phaseStart);
      const step = Math.min(0.04, Math.max(0, now - lastFrame) / 1000);
      lastFrame = now;

      switch (pose) {
        case "pounce": {
          const progress = Math.min(1, elapsed / pounceDuration);
          const advance = 1 - (1 - progress) ** 3;
          const startX = home();
          const startY = floor() - 63;
          x = startX + (pounceTarget.x - startX) * advance;
          y = startY + (pounceTarget.y - startY) * advance - Math.sin(Math.PI * progress) * 40;
          const frame = Math.min(17, Math.floor(progress * 18));
          paint(frame + (pounceTarget.x > startX ? 18 : 0));
          if (progress < 1) break;
          if (!mouse || Math.hypot(mouse.x - pounceTarget.x, mouse.y - pounceTarget.y) > 125) {
            sit();
            return;
          }
          lowReleaseArmed = false;
          highSince = null;
          liftMomentum = 0;
          x = mouse.x;
          y = mouse.y;
          setPose("hang", now);
          paint(4 * 18);
          break;
        }
        case "hang": {
          if (!grab && !followMouse(now)) {
            fall();
            break;
          }
          const pointer = grab ?? mouse;
          const target = pointer && now - pointer.time < 100 ? pointer.velocity : 0;
          liftMomentum += (target - liftMomentum) * 0.22;
          const speed = motion.matches ? 0 : liftMomentum;
          const swing = Math.max(0, Math.min(8, Math.round(4 - speed * 4)));
          const swayFrame = motion.matches ? 0 : Math.floor(elapsed / 34) % 18;
          paint(swing * 18 + swayFrame);
          break;
        }
        case "fall": {
          const t = elapsed / 1000;
          x = withinScreen(fallStartX + dropMomentum * t);
          y = Math.min(floor() - 44, fallStartY + 95 * t + 1250 * t * t);
          paint(Math.min(23, Math.floor(elapsed / 19)), "fall", dropMomentum < 0);
          if (y >= floor() - 44) {
            y = floor();
            setPose("land", now);
          }
          break;
        }
        case "land":
          paint(Math.min(23, Math.floor(elapsed / 16)), "land", home() > x);
          if (elapsed >= 384) setPose("run", now);
          break;
        case "run": {
          const distance = home() - x;
          const travel = 515 * step;
          if (Math.abs(distance) <= travel + 1) {
            sit();
            return;
          }
          x += Math.sign(distance) * travel;
          y = floor();
          paint(Math.floor(elapsed / 17) % 24 + (distance > 0 ? 24 : 0));
          break;
        }
        case "nuzzle":
        case "paw":
          if (elapsed >= greetingDuration) {
            sit();
            return;
          }
          paint(motion.matches ? 27 : Math.min(53, Math.floor(elapsed / greetingDuration * 54)), pose, gaze % 4 > 1);
          break;
        case "sit": {
          if (idleSince === null) return;
          const progress = Math.max(0, now - idleSince) % idleDuration / idleDuration;
          const frame = (gaze % 4) * 24 + Math.floor(progress * 24);
          if (frame !== lastPaintedIdleFrame) {
            paint(frame, "idle");
            lastPaintedIdleFrame = frame;
          }
          break;
        }
      }
      scheduleFrame();
    }

    function startGrab(event: PointerEvent) {
      if (event.button !== 0 || !event.isPrimary || grab) return;
      loadSheet("hang");
      if (idleSince !== null) sit();
      skipClick = false;
      grab = {
        pointerId: event.pointerId, startX: event.clientX, startY: event.clientY,
        x: event.clientX, y: event.clientY, time: event.timeStamp, velocity: 0, lifted: false,
      };
      button.setPointerCapture(event.pointerId);
    }

    function movePointer(event: PointerEvent) {
      if (!grab) {
        if (event.pointerType !== "mouse") return;
        const time = performance.now();
        mouse = {
          x: event.clientX,
          y: event.clientY,
          time,
          velocity: mouse ? (event.clientX - mouse.x) / Math.max(12, time - mouse.time) : 0,
        };
        const distance = Math.hypot(mouse.x - home(), mouse.y - (floor() - 115));
        pounceArmed ||= distance > rearmRadius;
        if (pose !== "sit") return;
        if (distance < 228 && !motion.matches) {
          loadSheet("hang");
          loadSheet("motion");
        }
        if (pounceArmed && distance <= pounceRadius && event.buttons === 0 && !motion.matches) {
          pounceArmed = false;
          pounceTarget = mouse;
          setPose("pounce");
          return;
        }
        const column = Math.max(0, Math.min(3, Math.floor(2 + (event.clientX - x) / 110)));
        const row = Math.max(0, Math.min(3, Math.floor(2 + (event.clientY - (y - 75)) / 120)));
        gaze = row * 4 + column;
        idleSince = null;
        const lookFrame = motion.matches ? 0 : Math.floor(time / 70) % 6;
        paint(gaze * 6 + lookFrame, distance < 228 ? "alert" : "sit");
        queueIdle();
        return;
      }
      if (event.pointerId !== grab.pointerId) return;

      grab.velocity = (event.clientX - grab.x) / Math.max(12, event.timeStamp - grab.time);
      grab.x = event.clientX;
      grab.y = event.clientY;
      grab.time = event.timeStamp;
      if (!grab.lifted && Math.hypot(grab.x - grab.startX, grab.y - grab.startY) < 5) return;

      x = withinScreen(grab.x);
      y = Math.max(6, Math.min(floor() + 6, grab.y));
      if (!grab.lifted) {
        grab.lifted = true;
        liftMomentum = grab.velocity;
        setPose("hang");
        paint(4 * 18);
      }
    }

    function releaseGrab(event: PointerEvent) {
      if (event.pointerId !== grab?.pointerId) return;
      const released = grab;
      grab = null;
      if (!released.lifted) return;
      skipClick = true;
      if (motion.matches) {
        sit();
        return;
      }
      fall(event.type === "pointerup" && event.timeStamp - released.time < 100 ? released.velocity : 0);
    }

    function pet(event: MouseEvent) {
      if ((skipClick && event.detail > 0) || !["sit", "nuzzle", "paw"].includes(pose)) return;
      const now = performance.now();
      setPose(now - lastPet < greetingDuration ? "paw" : "nuzzle", now);
      lastPet = now;
    }

    function resize() {
      if (!grab) sit();
    }

    function clearMouse() {
      mouse = null;
      pounceArmed = true;
    }

    sit();
    button.addEventListener("pointerdown", startGrab, { signal });
    button.addEventListener("pointerup", releaseGrab, { signal });
    button.addEventListener("pointercancel", releaseGrab, { signal });
    button.addEventListener("lostpointercapture", releaseGrab, { signal });
    button.addEventListener("click", pet, { signal });
    window.addEventListener("pointermove", movePointer, { signal, passive: true });
    document.addEventListener("pointerleave", clearMouse, { signal });
    window.addEventListener("blur", clearMouse, { signal });
    window.addEventListener("resize", resize, { signal });
    motion.addEventListener("change", () => {
      if (!grab) sit();
    }, { signal });

    return () => {
      events.abort();
      cancelAnimationFrame(frameRequest);
      window.clearTimeout(idleTimer);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      className="fixed z-2 inset-[0_auto_auto_0] size-0 p-0 rounded-[0.625rem] border-0 bg-transparent cursor-grab touch-none select-none data-[pose=hang]:cursor-grabbing data-[pose=pounce]:pointer-events-none data-following-mouse:pointer-events-none print:hidden"
      type="button"
      aria-label="ลูบน้องหมา"
    >
      <span
        ref={spriteRef}
        className="pointer-events-none absolute block bg-no-repeat"
        aria-hidden="true"
      />
    </button>
  );
}
