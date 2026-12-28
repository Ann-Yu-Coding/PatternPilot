import { useEffect, useState } from "react";
import type { DrillLog } from "../lib/practice-history";
import { typeLabel } from "../lib/mistake-types";

const SHOWN = 12;
const HEIGHT = 210;
const TOP = 34;
const BOTTOM = 164;
const LEFT = 58;

const day = (timestamp: number) =>
  new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

/**
 * Drill scores in the order they were done. The chosen type is the green line;
 * other drills stay as gray dots, so many types never tangle.
 */
export function DrillChart({ drills }: { drills: DrillLog[] }) {
  const [width, setWidth] = useState(720);
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const [chosen, setChosen] = useState<string | null>(null);
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    if (!element) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);
  const recent = [...drills]
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-SHOWN);
  // By name, as two older categories share one. Most recently practised first.
  const types = [...new Set(recent.map((d) => typeLabel(d.category)).reverse())];
  const type = chosen && types.includes(chosen) ? chosen : types[0];
  const step = (width - LEFT - 12) / recent.length;
  const x = (i: number) => LEFT + (i + 0.5) * step;
  const y = (d: DrillLog) => BOTTOM - (d.score / d.total) * (BOTTOM - TOP);
  const points = recent.map((d, i) => ({ d, i, on: typeLabel(d.category) === type }));
  const line = points.filter((p) => p.on);
  const shown = active === null ? null : recent[active];
  const describe = (d: DrillLog) =>
    `${typeLabel(d.category)}, ${day(d.timestamp)}: ${d.score} of ${d.total}`;
  return (
    <section className="drill-chart" aria-labelledby="drill-chart-title">
      <h2 id="drill-chart-title">Drill results</h2>
      <div className="drill-chart-card">
        <div className="drill-chart-types" role="group" aria-label="Type to highlight">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === type}
              onClick={() => setChosen(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div ref={setElement} className="drill-chart-plot">
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            aria-label={`Drill scores, oldest first. ${recent.map(describe).join("; ")}`}
          >
            {[0, 5].map((score) => {
              const at = score ? TOP : BOTTOM;
              return (
                <g key={score}>
                  <line
                    x1={LEFT}
                    x2={width}
                    y1={at}
                    y2={at}
                    className={score ? "is-goal" : ""}
                  />
                  <text x={0} y={at + 5}>
                    {score ? "5 of 5" : "0"}
                  </text>
                </g>
              );
            })}
            <polyline points={line.map((p) => `${x(p.i)},${y(p.d)}`).join(" ")} />
            {[...points].sort((a, b) => +a.on - +b.on).map(({ d, i, on }) => (
              <g key={i} className={on ? "is-on" : ""}>
                <circle cx={x(i)} cy={y(d)} r={on ? 6 : 4.5} />
                {on && (
                  <text x={x(i)} y={y(d) - 13} textAnchor="middle">
                    {d.score}
                  </text>
                )}
              </g>
            ))}
            {recent.map((d, i) =>
              i === 0 || day(d.timestamp) !== day(recent[i - 1].timestamp) ? (
                step > 48 || i === 0 || i === recent.length - 1 ? (
                  <text key={i} x={x(i)} y={BOTTOM + 30} textAnchor="middle">
                    {day(d.timestamp)}
                  </text>
                ) : null
              ) : null,
            )}
            {recent.map((_, i) => (
              <rect
                key={i}
                x={LEFT + i * step}
                y={0}
                width={step}
                height={HEIGHT}
                fill="transparent"
                onPointerEnter={() => setActive(i)}
                onPointerDown={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
              />
            ))}
          </svg>
          {shown && active !== null && (
            <p
              className="drill-chart-tip"
              style={{
                left: Math.min(Math.max(x(active), 100), Math.max(width - 100, 100)),
                top: y(shown) + 14,
              }}
            >
              {typeLabel(shown.category)}
              <br />
              {shown.score} of {shown.total} · {day(shown.timestamp)}
            </p>
          )}
        </div>
        <p className="drill-chart-note">
          Each dot is one drill. Gray dots are other types.
        </p>
      </div>
    </section>
  );
}
