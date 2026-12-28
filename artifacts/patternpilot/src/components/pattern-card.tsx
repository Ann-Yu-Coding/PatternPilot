import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import type { Pattern } from "../lib/practice-history";
import { groupBeside, typeLabel } from "../lib/mistake-types";
const kicker: Record<Pattern["scope"], string> = {
  "this-passage": "Pattern in this passage",
  "earlier-passage": "Pattern in an earlier passage",
  several: "Pattern across recent passages",
};
export function PatternCard({
  pattern,
  query,
  sessionId,
}: {
  pattern: Pattern;
  query: string;
  sessionId: string;
}) {
  const id = `pattern-${pattern.category.replace(/\W+/g, "-")}`;
  const name = typeLabel(pattern.category);
  return (
    <section
      className={`learner-pattern ${pattern.possible ? "is-possible" : ""}`}
      aria-labelledby={id}
    >
      <div className="learner-pattern-copy">
        <p className="learner-pattern-kicker">
          {pattern.possible ? "Possible pattern" : kicker[pattern.scope]}
        </p>
        <h2 id={id}>{name}</h2>
        <p className="pattern-evidence">
          {groupBeside(pattern.category)}
          {pattern.evidence}.
        </p>
      </div>
      <div className="learner-pattern-action">
        <Link
          className="learner-button"
          data-testid="link-result-training"
          href={`/training?${query}&session=${encodeURIComponent(sessionId)}`}
        >
          {pattern.possible ? "Check with 5 sentences" : "Practise 5 sentences"}{" "}
          <ArrowRight size={18} />
        </Link>
        <span>
          {pattern.possible
            ? "If you get them all, we drop it."
            : "Get all 5 to clear it."}
        </span>
      </div>
    </section>
  );
}
