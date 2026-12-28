import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useListPracticeSets } from "@workspace/api-client-react";
import { LearnerShell } from "./learner-shell";
import {
  MistakeGroup,
  NextCard,
  ProgressPreview,
} from "./progress-preview";
import { DrillChart } from "./drill-chart";
import { readHistory } from "../lib/history-storage";
import { drillQuery, withKnownWords } from "../lib/practice-history";
import { groupOf, typeLabel } from "../lib/mistake-types";
import { passageGroup } from "../lib/product-config";
import {
  mistakeGroups,
  progressPatterns,
  progressSummary,
} from "../lib/progress";
import "../progress.css";

const date = (timestamp: number) =>
  new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
const counted = (count: number, noun: string) =>
  `${count} ${noun}${count === 1 ? "" : "s"}`;

export function ProgressPage() {
  const [saved, setHistory] = useState(readHistory);
  const history = withKnownWords(saved);
  const { data: sets } = useListPracticeSets();
  useEffect(() => {
    const sync = () => setHistory(readHistory());
    window.addEventListener("storage", sync);
    window.addEventListener("pp-history-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pp-history-change", sync);
    };
  }, []);
  const summary = progressSummary(history);
  const patterns = progressPatterns(history);
  const next = patterns.find((p) => p.status !== "Cleared");
  const cleared = patterns.filter((p) => p.status === "Cleared");
  const drillHref = (type: string) =>
    `/training?${drillQuery(history, type)}&passage=${encodeURIComponent(summary.passages[0]?.passageId ?? "")}`;
  const groups = mistakeGroups(patterns);
  const clean = groups.filter((g) => g.count === 0).map((g) => g.name);
  return (
    <LearnerShell progress>
      <div className="progress-view">
        <header className="learner-intro">
          <h1>Your practice so far</h1>
          {summary.passages.length > 0 && (
            <p className="progress-subtitle">
              {counted(summary.passages.length, "passage")} · {summary.accuracy}%
              correct · {counted(summary.drills, "drill")}
            </p>
          )}
        </header>
        {!summary.passages.length ? (
          <section className="progress-empty">
            <p>Finish a passage to see your mistakes here.</p>
            <Link className="learner-button" href="/practice">
              Start practice
            </Link>
            <p className="progress-empty-hint">
              Here is what this page looks like after a passage or two:
            </p>
            <ProgressPreview />
          </section>
        ) : (
          <>
            {next ? (
              <NextCard
                kicker={`Practise next · ${groupOf(next.category)}`}
                title={typeLabel(next.category)}
                action="Practise 5 sentences"
                href={drillHref(next.category)}
              />
            ) : (
              <NextCard
                kicker="Nothing to fix right now"
                title="Try another passage"
                action="Go to practice"
                href="/practice"
              />
            )}
            {(next || cleared.length > 0) && (
              <section className="progress-mistakes">
                <h2>Your mistakes</h2>
                {next &&
                  groups.filter((g) => g.count > 0).map((group) => (
                    <MistakeGroup
                      key={group.name}
                      name={group.name}
                      count={group.count}
                      rows={group.types.map((p) => ({
                        key: p.category,
                        // Older practice may only have the broad group.
                        label:
                          typeLabel(p.category) === group.name
                            ? "From earlier practice"
                            : typeLabel(p.category),
                        drill: p.drills.at(-1),
                        href: drillHref(p.category),
                      }))}
                    />
                  ))}
                {next && clean.length > 0 && (
                  <p className="progress-clean">
                    No misses in{" "}
                    {new Intl.ListFormat("en-US", { type: "disjunction" }).format(clean)}
                  </p>
                )}
                {cleared.length > 0 && (
                  <details className="progress-cleared">
                    <summary>✓ {cleared.length} cleared</summary>
                    <ul>
                      {cleared.map((p) => (
                        <li key={p.category}>
                          <span>{typeLabel(p.category)}</span>
                          <Link className="row-button" href={drillHref(p.category)}>
                            Review →
                            <span className="sr-only"> {typeLabel(p.category)}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
                <p className="progress-footnote">
                  From your last 5 passages. Get 5 of 5 in a drill to clear a
                  mistake.
                </p>
              </section>
            )}
            {!!history.drills?.length && <DrillChart drills={history.drills} />}
            <section className="progress-passages">
              <h2>Passages</h2>
              <ol>
                {summary.passages.map((a) => (
                  <li key={a.id}>
                    <div>
                      <h3>{a.title}</h3>
                      <p>
                        {passageGroup(a.passageId) ??
                          a.topic ??
                          sets?.find((s) => s.id === a.passageId)?.topic}{" "}
                        · {date(a.timestamp)}
                      </p>
                    </div>
                    <span className="passage-score">
                      {a.score} of {a.total}
                    </span>
                    {a.review ? (
                      <Link
                        href={`/results?attempt=${encodeURIComponent(a.id)}`}
                        className="row-button"
                      >
                        Review →<span className="sr-only"> {a.title}</span>
                      </Link>
                    ) : (
                      <span className="progress-unavailable">No review saved</span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          </>
        )}
      </div>
    </LearnerShell>
  );
}
