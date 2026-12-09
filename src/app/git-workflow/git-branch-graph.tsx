"use client";

import { useEffect, useId, useRef, useState } from "react";

const branches = {
  main: {
    name: "main",
    colors:
      "[--branch-color:#306F8E] [--branch-highlight:#9ED6E9] [--branch-tint:#C5E6F1]",
  },
  develop: {
    name: "develop",
    colors:
      "[--branch-color:#8058C2] [--branch-highlight:#D2B9FF] [--branch-tint:#E3D7F7]",
  },
  feature: {
    name: "Branch Feature",
    colors:
      "[--branch-color:#1E795D] [--branch-highlight:#91E8C9] [--branch-tint:#C1EBD8]",
  },
};

type Branch = keyof typeof branches;
type GraphLayout = {
  direction: "horizontal" | "vertical";
  viewBox: string;
  times: readonly number[];
  lanes: Record<Branch, number>;
};

const layouts: GraphLayout[] = [
  {
    direction: "horizontal",
    viewBox: "0 0 720 232",
    times: [32, 125, 225, 315, 395, 485, 550, 660],
    lanes: { main: 44, develop: 110, feature: 176 },
  },
  {
    direction: "vertical",
    viewBox: "0 0 276 372",
    times: [24, 63, 111, 152, 192, 249, 286, 340],
    lanes: { main: 20, develop: 66, feature: 112 },
  },
];

const segments = [
  { from: "main", to: "main", start: 0, end: 7, delay: 0, duration: 360 },
  { from: "develop", to: "develop", start: 0, end: 1, delay: 0, duration: 360 },
  {
    from: "develop",
    to: "develop",
    start: 1,
    end: 5,
    delay: 580,
    duration: 900,
  },
  {
    from: "develop",
    to: "feature",
    start: 1,
    end: 2,
    delay: 450,
    duration: 490,
  },
  {
    from: "feature",
    to: "feature",
    start: 2,
    end: 3,
    delay: 940,
    duration: 320,
  },
  {
    from: "feature",
    to: "feature",
    start: 3,
    end: 4,
    delay: 1260,
    duration: 320,
  },
  {
    from: "feature",
    to: "develop",
    start: 4,
    end: 5,
    delay: 1730,
    duration: 550,
  },
  {
    from: "develop",
    to: "develop",
    start: 5,
    end: 6,
    delay: 2280,
    duration: 280,
  },
  { from: "develop", to: "main", start: 6, end: 7, delay: 2730, duration: 560 },
] as const;

const commits = [
  { branch: "main", time: 0, delay: 0 },
  { branch: "develop", time: 0, delay: 0 },
  { branch: "develop", time: 1, delay: 320, label: "Create Branch" },
  { branch: "feature", time: 2, delay: 900 },
  { branch: "feature", time: 3, delay: 1220, label: "Branch Feature" },
  { branch: "feature", time: 4, delay: 1540 },
  { branch: "develop", time: 5, delay: 2240, label: "Merge Pull Request" },
  { branch: "develop", time: 6, delay: 2510 },
  { branch: "main", time: 7, delay: 3250, label: "Production Branch" },
] as const;

function BranchDiagram({ layout }: { layout: GraphLayout }) {
  const haloFilter = useId();
  const { direction, lanes, times, viewBox } = layout;
  const vertical = direction === "vertical";
  const finalTime = times.length - 1;
  const guideEnd = times[finalTime] + 22;
  const coordinate = (time: number, lane: number) =>
    vertical ? [lane, time] : [time, lane];
  const paths = segments.map((segment) => {
    const { from, to, start, end } = segment;
    const midpoint = (times[start] + times[end]) / 2;
    const origin = coordinate(times[start], lanes[from]).join(" ");
    const destination = coordinate(times[end], lanes[to]).join(" ");
    const firstControl = coordinate(midpoint, lanes[from]).join(" ");
    const secondControl = coordinate(midpoint, lanes[to]).join(" ");

    return {
      ...segment,
      origin,
      curve: `C ${firstControl} ${secondControl} ${destination}`,
      flowBranch: to === "feature" ? to : from,
    };
  });

  return (
    <svg
      className={`h-auto w-full overflow-visible ${vertical ? "mx-auto hidden max-w-84 portfolio-mobile:block" : "block portfolio-mobile:hidden"}`}
      viewBox={viewBox}
      aria-hidden="true"
    >
      <defs>
        <filter id={haloFilter} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={1.4} />
        </filter>
      </defs>

      {Object.entries(lanes).map(([branch, lane]) => (
        <path
          key={branch}
          className="fill-none stroke-home-line"
          strokeWidth={1.5}
          strokeDasharray="2 6"
          strokeLinecap="round"
          d={`M ${coordinate(times[0] - 12, lane).join(" ")} L ${coordinate(guideEnd, lane).join(" ")}`}
        />
      ))}

      {paths.map(({ from, start, end, origin, curve, delay, duration }) => (
        <path
          key={`${from}-${start}-${end}`}
          className={`git-branch-graph__line fill-none stroke-(--branch-color) ${branches[from].colors}`}
          strokeWidth={4}
          strokeLinecap="round"
          d={`M ${origin} ${curve}`}
          pathLength={1}
          style={{
            animationDelay: `${delay}ms`,
            animationDuration: `${duration}ms`,
          }}
        />
      ))}

      {Object.entries(branches).map(([branch, { colors }]) => {
        const route = paths.filter(({ flowBranch }) => flowBranch === branch);
        const [first] = route;
        const startTime = Math.max(
          ...route.map(({ delay, duration }) => delay + duration),
        );
        const d = `M ${first.origin} ${route.map(({ curve }) => curve).join(" ")}`;

        return (
          <g
            key={branch}
            className={`pointer-events-none fill-none ${colors}`}
            strokeLinecap="round"
          >
            <path
              className="git-branch-graph__line-glow opacity-0"
              strokeWidth={6}
              d={d}
              style={{ animationDelay: `${startTime}ms` }}
            />
            <path
              className="git-branch-graph__flow stroke-(--branch-highlight) opacity-0"
              strokeWidth={4.5}
              d={d}
              style={{ animationDelay: `${startTime}ms, ${startTime}ms` }}
            />
          </g>
        );
      })}

      {commits.map((commit, index) => {
        const { branch, time, delay } = commit;
        const [x, y] = coordinate(times[time], lanes[branch]);
        const labelAtRightEdge = !vertical && time === finalTime;

        return (
          <g
            key={`${branch}-${time}`}
            className={`git-branch-graph__commit ${branches[branch].colors}`}
            style={{ animationDelay: `${delay}ms` }}
          >
            <circle
              className="git-branch-graph__halo fill-none stroke-(--branch-color) opacity-0"
              cx={x}
              cy={y}
              r={7}
              strokeWidth={2.5}
              filter={`url(#${haloFilter})`}
              style={{ animationDelay: `${delay + 180 + index * 90}ms` }}
            />
            <circle
              className="fill-(--branch-tint) stroke-(--branch-color)"
              strokeWidth={2.5}
              cx={x}
              cy={y}
              r={7}
            />
            {"label" in commit && (
              <text
                className="fill-home-muted text-[10px] font-medium"
                x={vertical ? x + 17 : labelAtRightEdge ? guideEnd : x}
                y={vertical ? y + 5 : y + (branch === "feature" ? 32 : -21)}
                textAnchor={
                  vertical ? "start" : labelAtRightEdge ? "end" : "middle"
                }
              >
                {commit.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function GitBranchGraph() {
  const diagram = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);
  const [playback, setPlayback] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const target = diagram.current;
    if (!target) return;
    if (!("IntersectionObserver" in window)) {
      target.setAttribute("data-in-view", "");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        target.toggleAttribute("data-in-view", inView);
        if (inView && !hasStarted.current) {
          hasStarted.current = true;
          setPlayback(1);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="git-branch-graph rounded-portfolio-control border border-home-line bg-white p-[clamp(0.875rem,2.5vw,1.625rem)]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h4>เส้นทางของฟีเจอร์ใน Gitflow</h4>
        <button
          className="min-h-10  cursor-pointer rounded-portfolio-control border border-home-line bg-white px-3 text-portfolio-small text-(--accent) [font-family:inherit] [line-height:inherit] hover:bg-(--accent-wash) hover:text-(--accent-deep) motion-reduce:hidden"
          type="button"
          aria-label="เล่นแอนิเมชัน Gitflow อีกครั้ง"
          onClick={() => {
            hasStarted.current = true;
            setPaused(false);
            setPlayback((current) => current + 1);
          }}
        >
          <span aria-hidden="true" className="font-bold">
            ↻
          </span>
        </button>
      </div>

      <ul
        className="mbs-3.5 mbe-2 flex list-none flex-wrap gap-x-2 gap-y-1.5 p-0 text-[0.875rem]"
        role="list"
      >
        {Object.values(branches).map(({ name, colors }) => (
          <li
            key={name}
            className={`rounded-sm border border-(--branch-color) bg-(--branch-tint) px-2.5 text-[color-mix(in_srgb,var(--branch-color)_82%,black)] ${colors}`}
          >
            <code>{name}</code>
          </li>
        ))}
      </ul>

      <div
        ref={diagram}
        className="relative"
        data-paused={paused ? "" : undefined}
      >
        <div key={playback} data-playing={playback > 0 ? "" : undefined}>
          {layouts.map((layout) => (
            <BranchDiagram key={layout.direction} layout={layout} />
          ))}
        </div>
        <button
          type="button"
          className="absolute inset-e-0 inset-be-0 grid size-11 cursor-pointer place-items-center rounded-portfolio-control border-0 bg-transparent text-home-muted hover:bg-neutral-100 motion-reduce:hidden"
          aria-label="หยุดแอนิเมชัน Gitflow ชั่วคราว"
          aria-pressed={paused}
          title={paused ? "เล่นแอนิเมชันต่อ" : "หยุดแอนิเมชันชั่วคราว"}
          onClick={() => setPaused((current) => !current)}
        >
          <svg
            viewBox="0 0 16 16"
            className="size-4 fill-current"
            aria-hidden="true"
          >
            <path d={paused ? "M5 3v10l8-5z" : "M4 3h3v10H4zm5 0h3v10H9z"} />
          </svg>
        </button>
      </div>
    </figure>
  );
}
