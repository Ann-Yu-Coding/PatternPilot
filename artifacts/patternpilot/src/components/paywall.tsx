import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Check } from "lucide-react";
import { LearnerShell } from "./learner-shell";
import { readHistory } from "../lib/history-storage";
import { typeLabel } from "../lib/mistake-types";
import { latestPassages, findPatterns } from "../lib/practice-history";
import { grantEarlyAccess, hasEarlyAccess } from "../lib/early-access";
import { noteUsage } from "../lib/usage";
import {
  FREE_PASSAGE_LIMIT,
  MONTHLY_PRICE_USD,
  SEEDED_PASSAGE_ORDER,
} from "../lib/product-config";
const MORE = SEEDED_PASSAGE_ORDER.length - FREE_PASSAGE_LIMIT;
export function Paywall() {
  useEffect(() => noteUsage("seen"), []);
  const history = readHistory(),
    latest = latestPassages(history),
    patterns = findPatterns(history);
  const score = latest.reduce((n, a) => n + a.score, 0),
    total = latest.reduce((n, a) => n + a.total, 0);
  return (
    <LearnerShell>
      <section className="paywall-panel">
        <p className="learner-eyebrow">
          {latest.length >= FREE_PASSAGE_LIMIT
            ? "Free practice complete"
            : "Full access"}
        </p>
        <h1>
          {latest.length >= FREE_PASSAGE_LIMIT
            ? `Keep going: ${MORE} more passages are waiting.`
            : "More practice, when you’re ready."}
        </h1>
        {total > 0 && (
          <div className="paywall-summary">
            <p>So far · latest attempts</p>
            <strong>
              {score} / {total} correct
              {patterns.length
                ? ` · ${patterns[0].possible ? "Possible pattern" : "Pattern"}: ${typeLabel(patterns[0].category)}`
                : ""}
            </strong>
          </div>
        )}
        <ul>
          {[
            `${MORE} more original passages across 8 topics`,
            "Your mistakes tracked from one passage to the next",
            "Follow-up drills for each type of mistake",
          ].map((text) => (
            <li key={text}>
              <Check size={18} />
              {text}
            </li>
          ))}
        </ul>
        <Link
          className="learner-button"
          href="/waitlist"
          onClick={() => noteUsage("clicked")}
        >
          Unlock full access · ${MONTHLY_PRICE_USD}/month
        </Link>
        <p className="paywall-note">
          No payment is taken today.
        </p>
        <Link className="paywall-back" href="/results">
          Not now: review my answers
        </Link>
      </section>
    </LearnerShell>
  );
}
export function Waitlist() {
  const [email, setEmail] = useState(""),
    [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
      () => (hasEarlyAccess() ? "saved" : "idle"),
    );
  return (
    <LearnerShell>
      <section className="paywall-panel">
        <p className="learner-eyebrow">Seed users</p>
        <h1>
          {status === "saved" ? "You’re a seed user." : "Get full access free as a seed user"}
        </h1>
        {status === "saved" ? (
          <>
            <p>
              Every passage is now open in this browser. We’ll also email you
              when full access is available.
            </p>
            <Link className="learner-button" href="/practice?next">
              Start the next passage
            </Link>
          </>
        ) : (
          <>
            <p>
              We’re not taking payments yet. Leave your email and all {MORE}{" "}
              other passages open right away, at no cost. Full access is
              planned at ${MONTHLY_PRICE_USD}/month later.
            </p>
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                if (status === "saving") return;
                setStatus("saving");
                try {
                  const response = await fetch(
                    `${import.meta.env.BASE_URL}api/waitlist`,
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ email: email.trim() }),
                    },
                  );
                  if (!response.ok) throw new Error();
                  grantEarlyAccess();
                  noteUsage("joined");
                  setStatus("saved");
                  setEmail("");
                } catch {
                  setStatus("error");
                }
              }}
            >
              <label>
                Email address
                <input
                  type="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="you@example.com"
                  disabled={status === "saving"}
                />
              </label>
              {status === "error" && (
                <p role="alert">
                  We couldn’t save your email. Please try again.
                </p>
              )}
              <button className="learner-button" disabled={status === "saving"}>
                {status === "saving" ? "Saving…" : "Open every passage"}
              </button>
              <p className="paywall-note">
                We’ll use your email only to contact you about Pattern Study.
              </p>
            </form>
          </>
        )}
        <Link className="paywall-back" href="/results">
          Back to my answers
        </Link>
      </section>
    </LearnerShell>
  );
}
