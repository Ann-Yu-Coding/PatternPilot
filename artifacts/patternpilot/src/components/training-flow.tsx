import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Check, X, ArrowRight } from "lucide-react";
import {
  getGetTargetedTrainingQueryKey,
  GetTargetedTrainingCategoryKey,
  MistakeType,
  useGetTargetedTraining,
  useSubmitTrainingDrill,
  useStartPracticeSession,
} from "@workspace/api-client-react";
import type { ResultItem, TrainingResult } from "@workspace/api-client-react";
import { InlineBlank } from "./inline-blank";
import { LabelledSentence } from "./labelled-sentence";
import { finishDrill } from "../lib/practice-history";
import { groupOf, typeLabel } from "../lib/mistake-types";
import { readHistory, saveHistory } from "../lib/history-storage";
import "../practice.css";

const legacyCategories: Record<string, string> = {
  "noun-formation": "Word form",
  "verb-inflection": "Grammar ending",
  spelling: "Spelling",
  "contextual-prediction": "Context / meaning",
  "academic-vocabulary": "Word retrieval",
};

export function TrainingFlow() {
  const params = new URLSearchParams(window.location.search);
  const passageId = params.get("passage");
  const start = useStartPracticeSession();
  const started = useRef(false);
  const [progressSession, setProgressSession] = useState("");
  useEffect(() => {
    if (!passageId || started.current) return;
    started.current = true;
    start.mutate(
      { data: { setIds: [passageId] } },
      {
        onSuccess: (session) => setProgressSession(session.id),
      },
    );
  }, [passageId]);
  const sessionId = passageId
    ? progressSession
    : params.get("session") || sessionStorage.getItem("pp-session") || "";
  const categoryKey = Object.values(GetTargetedTrainingCategoryKey).find(
    (k) => k === params.get("category"),
  );
  const missed = params.get("missed") || undefined;
  const mistakeType = Object.values(MistakeType).find(
    (type) => type === params.get("type"),
  );
  // What this drill is logged and cleared under: the specific type, or the
  // broad category for practice saved before types existed.
  const category =
    mistakeType ??
    (categoryKey && legacyCategories[categoryKey]) ??
    "Word form";
  // Each visit starts on the group after the last one practised.
  const [firstGroup] = useState(
    () =>
      (readHistory().drills || []).filter(
        (drill) => drill.category === category,
      ).length + 1,
  );
  const [extraGroups, setExtraGroups] = useState(0);
  const drillParams = missed
    ? { categoryKey, missed, mistakeType, group: firstGroup + extraGroups }
    : { categoryKey };
  const training = useGetTargetedTraining(sessionId, drillParams, {
    query: {
      queryKey: getGetTargetedTrainingQueryKey(sessionId, drillParams),
      enabled: !!sessionId,
      retry: false,
    },
  });
  const submit = useSubmitTrainingDrill();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<ResultItem | null>(null);
  const [result, setResult] = useState<TrainingResult | null>(null);
  const input = useRef<HTMLInputElement | null>(null);
  const action = useRef<HTMLButtonElement | null>(null);
  const logged = useRef(false);
  const shownRules = useRef(new Set<string>());
  const [rule, setRule] = useState("");
  const prompts = training.data?.prompts || [];
  const prompt = prompts[index];
  const check = () => {
    if (!prompt || submit.isPending) return;
    submit.mutate(
      {
        sessionId,
        params: drillParams,
        data: {
          itemId: prompt.id,
          answers: [{ blankId: prompt.id, value: answers[prompt.id] || "" }],
        },
      },
      {
        onSuccess: (r) => {
          const item = r.items[0];
          // A rule appears once per group; the labels are enough after that.
          const explanation = item.explanation || "";
          setRule(shownRules.current.has(explanation) ? "" : explanation);
          shownRules.current.add(explanation);
          setFeedback(item);
          requestAnimationFrame(() => action.current?.focus());
        },
      },
    );
  };
  const next = () => {
    if (submit.isPending) return;
    if (index < prompts.length - 1) {
      setIndex((i) => i + 1);
      setFeedback(null);
      submit.reset();
      requestAnimationFrame(() => input.current?.focus());
      return;
    }
    submit.mutate(
      {
        sessionId,
        params: drillParams,
        data: {
          answers: prompts.map((p) => ({
            blankId: p.id,
            value: answers[p.id] || "",
          })),
        },
      },
      {
        onSuccess: (r) => {
          setResult(r);
          if (!logged.current) {
            logged.current = true;
            saveHistory(finishDrill(readHistory(), category, r.score, r.total));
          }
          requestAnimationFrame(() =>
            document.getElementById("drill-result")?.focus(),
          );
        },
      },
    );
  };
  const tryAnotherGroup = () => {
    setExtraGroups((n) => n + 1);
    setIndex(0);
    setAnswers({});
    setFeedback(null);
    setResult(null);
    submit.reset();
    logged.current = false;
    shownRules.current.clear();
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>(".drill-main")?.focus(),
    );
  };
  const split = prompt?.prompt.split(/_{2,}/) || [""];
  const before =
    prompt?.prefix && split[0].endsWith(prompt.prefix)
      ? split[0].slice(0, -prompt.prefix.length)
      : split[0];
  return (
    <div className="learner-page drill-page">
      <header className="drill-header">
        <Link
          href={passageId ? "/dashboard" : "/results"}
          aria-label="Close practice"
        >
          <X size={24} />
        </Link>
        <div
          className="drill-segments"
          role="progressbar"
          aria-label="Drill progress"
          aria-valuemin={0}
          aria-valuemax={5}
          aria-valuenow={result ? 5 : index + (feedback ? 1 : 0)}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i <= index ? "active" : ""} />
          ))}
        </div>
        <span>{result ? 5 : index + 1} / 5</span>
      </header>
      <main className="drill-main" tabIndex={-1}>
        {passageId && !progressSession && !start.isError ? (
          <p role="status">Loading your sentences…</p>
        ) : !sessionId || training.isError ? (
          <div>
            <h1>Start with a passage.</h1>
            <p>
              This practice session is no longer available. Complete a passage
              to start a fresh drill.
            </p>
            <Link className="learner-button" href="/practice">
              Go to practice
            </Link>
          </div>
        ) : training.isLoading ? (
          <p role="status">Loading your sentences…</p>
        ) : prompts.length !== 5 ? (
          <div>
            <p>This drill isn’t ready yet.</p>
            <Link href="/results">Back to your answers</Link>
          </div>
        ) : result ? (
          <section className="drill-complete">
            <p className="learner-eyebrow">Practice complete</p>
            <h1 id="drill-result" tabIndex={-1}>
              {result.score} / {result.total} correct
            </h1>
            <p>
              {result.score === 5
                ? `No misses this time. We’ve cleared “${typeLabel(category)}” from your mistakes.`
                : "A few to revisit. These stay on your list for now."}
            </p>
            <div className="drill-choices">
              {missed && extraGroups === 0 && (
                <button className="learner-button" onClick={tryAnotherGroup}>
                  Try another 5
                </button>
              )}
              <Link
                className={`learner-button ${missed && extraGroups === 0 ? "secondary" : ""}`}
                href={passageId ? "/dashboard" : "/results"}
              >
                {passageId ? "Back to progress" : "Back to my answers"}{" "}
                <ArrowRight size={16} />
              </Link>
            </div>
            {!passageId && <Link href="/dashboard">View progress</Link>}
          </section>
        ) : (
          <>
            <p className="learner-eyebrow">{groupOf(category)} practice</p>
            {missed && training.data && (feedback || index > 0) && (
              <p className="drill-focus">Focus: {training.data.title}</p>
            )}
            {feedback?.parts ? (
              <p className="drill-sentence is-labelled">
                <LabelledSentence
                  parts={feedback.parts}
                  wrongAnswer={
                    feedback.isCorrect
                      ? undefined
                      : `${prompt.prefix}${feedback.submitted || "—"}`
                  }
                />
              </p>
            ) : (
              <p className="drill-sentence">
                {before}
                {feedback ? (
                  <span
                    className={
                      feedback.isCorrect ? "drill-correct" : "drill-correction"
                    }
                  >
                    {!feedback.isCorrect && (
                      <>
                        <del>
                          {prompt.prefix}
                          {feedback.submitted || "—"}
                        </del>{" "}
                      </>
                    )}
                    <span>{feedback.fullWord}</span>
                  </span>
                ) : (
                  <InlineBlank
                    key={prompt.id}
                    id={prompt.id}
                    prefix={prompt.prefix}
                    length={prompt.missingLength}
                    value={answers[prompt.id] || ""}
                    disabled={submit.isPending}
                    inputRef={(node) => {
                      input.current = node;
                    }}
                    onChange={(value) =>
                      setAnswers((a) => ({ ...a, [prompt.id]: value }))
                    }
                    onNext={check}
                    onPrevious={() => {}}
                  />
                )}
                {split.slice(1).join(" ")}
              </p>
            )}
            {feedback && (
              <section className="drill-feedback" role="status">
                <h2>
                  {feedback.isCorrect ? <Check size={20} /> : <X size={20} />}{" "}
                  {feedback.isCorrect ? "Correct" : "Not quite"}
                </h2>
                {rule && <p>{rule}</p>}
              </section>
            )}
            {submit.isError && (
              <p role="alert">
                We couldn’t check this answer. Please try again.
              </p>
            )}
            <button
              ref={action}
              className="learner-button drill-action"
              onClick={feedback ? next : check}
              disabled={submit.isPending}
            >
              {submit.isPending
                ? "Checking…"
                : feedback
                  ? index === 4
                    ? "Finish practice"
                    : "Next"
                  : "Check answer"}
            </button>
          </>
        )}
      </main>
    </div>
  );
}
