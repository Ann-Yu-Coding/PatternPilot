import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import "../progress.css";

const misses = (count: number) =>
  count === 0 ? "No misses" : `${count} ${count === 1 ? "miss" : "misses"}`;

/** The one thing to practise next. */
export function NextCard({
  kicker,
  title,
  action,
  href,
}: {
  kicker: string;
  title: string;
  action: string;
  href?: string;
}) {
  return (
    <section className="progress-next" aria-label="Practise next">
      <div>
        <p className="progress-next-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {href ? (
        <Link className="learner-button" href={href}>
          {action} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      ) : (
        <span className="learner-button" aria-hidden="true">
          {action}
        </span>
      )}
    </section>
  );
}

export type MistakeRow = {
  key: string;
  label: string;
  drill?: { score: number; total: number };
  href?: string;
};

function Row({ row }: { row: MistakeRow }) {
  return (
    <li className="mistake-row">
      <div className="mistake-type">
        <h4>{row.label}</h4>
        <span className="mistake-drill">
          {row.drill && (
            <>
              {row.drill.total === 5 && (
                <span className="drill-dots" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <i
                      key={i}
                      className={i < row.drill!.score ? "is-filled" : ""}
                    />
                  ))}
                </span>
              )}
              <span className="sr-only">Last drill: </span>
              {row.drill.score} of {row.drill.total}
            </>
          )}
        </span>
      </div>
      <div className="mistake-action">
        {row.href ? (
          <Link className="row-button" href={row.href}>
            Practise →<span className="sr-only"> {row.label}</span>
          </Link>
        ) : (
          <span className="row-button" aria-hidden="true">
            Practise →
          </span>
        )}
      </div>
    </li>
  );
}

const ROWS_SHOWN = 3;

/** One of the five groups, with the specific types the learner missed. */
export function MistakeGroup({
  name,
  count,
  rows,
}: {
  name: string;
  count: number;
  rows: MistakeRow[];
}) {
  const more = rows.slice(ROWS_SHOWN);
  return (
    <section className={`mistake-group ${count ? "" : "is-empty"}`}>
      <header>
        <h3>{name}</h3>
        <span>{misses(count)}</span>
      </header>
      <div>
        {rows.length > 0 && (
          <ul>
            {rows.slice(0, ROWS_SHOWN).map((row) => (
              <Row key={row.key} row={row} />
            ))}
          </ul>
        )}
        {more.length > 0 && (
          <details>
            <summary>
              {more.length} more {more.length === 1 ? "type" : "types"}
            </summary>
            <ul>
              {more.map((row) => (
                <Row key={row.key} row={row} />
              ))}
            </ul>
          </details>
        )}
      </div>
    </section>
  );
}

/**
 * A static, clearly labelled example of the Progress page, for the homepage
 * and the empty state. It never shows real learner data.
 */
export function ProgressPreview() {
  return (
    <figure
      className="progress-preview"
      aria-label="Example progress, not real learner data"
    >
      <span className="progress-preview-tag">Example</span>
      <NextCard
        kicker="Practise next · Grammar endings"
        title="One or more than one"
        action="Practise 5 sentences"
      />
      <MistakeGroup
        name="Grammar endings"
        count={2}
        rows={[
          {
            key: "plural",
            label: "One or more than one",
          },
        ]}
      />
      <MistakeGroup
        name="Word form"
        count={1}
        rows={[
          {
            key: "verb",
            label: "Verb or noun",
            drill: { score: 3, total: 5 },
          },
        ]}
      />
      <MistakeGroup
        name="Small words"
        count={1}
        rows={[
          {
            key: "th",
            label: "Small words with th-",
          },
        ]}
      />
    </figure>
  );
}
