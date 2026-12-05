"use client";

import { useEffect, useRef, useState } from "react";

const branches = {
  main: {
    name: "main",
    colors: "[--branch-color:#25647f] [--branch-tint:#d7edf9]",
  },
  develop: {
    name: "develop",
    colors: "[--branch-color:#6747a5] [--branch-tint:#ebe2fb]",
  },
  feature: {
    name: "Branch Feature",
    colors: "[--branch-color:#187355] [--branch-tint:#d5f0e2]",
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
  { branch: "develop", time: 1, delay: 320, label: "แยก Branch" },
  { branch: "feature", time: 2, delay: 900 },
  { branch: "feature", time: 3, delay: 1220, label: "Branch Feature" },
  { branch: "feature", time: 4, delay: 1540 },
  { branch: "develop", time: 5, delay: 2240, label: "รวม Pull Request" },
  { branch: "develop", time: 6, delay: 2510 },
  { branch: "main", time: 7, delay: 3250, label: "Production Branch" },
] as const;

function BranchDiagram({ layout }: { layout: GraphLayout }) {
  const { direction, lanes, times, viewBox } = layout;
  const vertical = direction === "vertical";
  const finalTime = times.length - 1;
  const guideEnd = times[finalTime] + 22;
  const coordinate = (time: number, lane: number) =>
    vertical ? [lane, time] : [time, lane];

  return (
    <svg
      className={`h-auto w-full ${vertical ? "mx-auto hidden max-w-84 portfolio-mobile:block" : "block portfolio-mobile:hidden"}`}
      viewBox={viewBox}
      aria-hidden="true"
    >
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

      {segments.map(({ from, to, start, end, delay, duration }) => {
        const midpoint = (times[start] + times[end]) / 2;
        const origin = coordinate(times[start], lanes[from]).join(" ");
        const destination = coordinate(times[end], lanes[to]).join(" ");
        const firstControl = coordinate(midpoint, lanes[from]).join(" ");
        const secondControl = coordinate(midpoint, lanes[to]).join(" ");

        return (
          <path
            key={`${from}-${start}-${end}`}
            className={`git-branch-graph__line fill-none stroke-(--branch-color) ${branches[from].colors}`}
            strokeWidth={3}
            strokeLinecap="round"
            d={`M ${origin} C ${firstControl} ${secondControl} ${destination}`}
            pathLength={1}
            style={{
              animationDelay: `${delay}ms`,
              animationDuration: `${duration}ms`,
            }}
          />
        );
      })}

      {commits.map((commit) => {
        const { branch, time, delay } = commit;
        const [x, y] = coordinate(times[time], lanes[branch]);
        const labelAtRightEdge = !vertical && time === finalTime;

        return (
          <g
            key={`${branch}-${time}`}
            className="git-branch-graph__commit"
            style={{ animationDelay: `${delay}ms` }}
          >
            <circle
              className={`fill-(--branch-tint) stroke-(--branch-color) ${branches[branch].colors}`}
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
  const userPlayed = useRef(false);
  const [playback, setPlayback] = useState(0);

  useEffect(() => {
    const target = diagram.current;
    if (!target || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        if (!userPlayed.current) setPlayback(1);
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
          className="min-h-11 cursor-pointer rounded-portfolio-control border border-home-line bg-white px-3 text-portfolio-small text-(--accent) [font-family:inherit] [line-height:inherit] hover:bg-(--accent-wash) hover:text-(--accent-deep) motion-reduce:hidden"
          type="button"
          aria-label="เล่นแอนิเมชัน Gitflow อีกครั้ง"
          onClick={() => {
            userPlayed.current = true;
            setPlayback((current) => current + 1);
          }}
        >
          <span aria-hidden="true">↻</span> เล่นอีกครั้ง
        </button>
      </div>

      <ul
        className="mbs-3.5 mbe-2 flex list-none flex-wrap gap-x-2 gap-y-1.5 p-0 text-[0.875rem]"
        role="list"
      >
        {Object.values(branches).map(({ name, colors }) => (
          <li
            key={name}
            className={`rounded-sm border border-(--branch-color) bg-(--branch-tint) px-2.5 text-(--branch-color) ${colors}`}
          >
            <code>{name}</code>
          </li>
        ))}
      </ul>

      <div ref={diagram}>
        <div key={playback} data-playing={playback > 0 ? "" : undefined}>
          {layouts.map((layout) => (
            <BranchDiagram key={layout.direction} layout={layout} />
          ))}
        </div>
      </div>
    </figure>
  );
}
