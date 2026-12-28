import type { PracticeSet, PracticeResult } from "@workspace/api-client-react";
import { groupOf, isMistakeType, typeFromCategory } from "./mistake-types";
export type Miss = {
  blankId: string;
  /** The specific type of mistake; older practice may hold a broad category. */
  errorCategory: string;
  skipped?: boolean;
  passageId: string;
  timestamp: number;
};
export type Attempt = {
  id: string;
  passageId: string;
  title: string;
  topic?: string;
  review?: {
    set: PracticeSet;
    result: PracticeResult;
    elapsed: number;
    /** The learner paused, so `elapsed` is clock time, not their full time. */
    paused?: boolean;
  };
  timestamp: number;
  score: number;
  total: number;
  elapsed: number;
  misses: Miss[];
};
export type DrillLog = {
  category: string;
  score: number;
  total: number;
  timestamp: number;
};
export type History = {
  attempts: Attempt[];
  cleared: Record<string, number>;
  drills?: DrillLog[];
};
export const emptyHistory = (): History => ({
  attempts: [],
  cleared: {},
  drills: [],
});
/**
 * Give mistakes saved with a broad category their specific type where the
 * saved answers settle it. Cleared ones keep the name they were cleared under.
 */
export function withSpecificTypes(history: History): History {
  return {
    ...history,
    attempts: history.attempts.map((a) => ({
      ...a,
      misses: a.misses.map((m) => {
        const item = a.review?.result?.items?.find((i) => i.blankId === m.blankId);
        if (!item || isMistakeType(m.errorCategory) || history.cleared[`${a.id}:${m.blankId}`])
          return m;
        return {
          ...m,
          errorCategory: typeFromCategory(m.errorCategory, item.fullWord),
          skipped: !item.submitted.trim(),
        };
      }),
    })),
  };
}
/**
 * Leave out active mistakes from before full answers were saved: without the
 * word, there is nothing to show or fix. For display only; nothing is deleted.
 */
export function withKnownWords(history: History): History {
  return {
    ...history,
    attempts: history.attempts.map((a) => ({
      ...a,
      misses: a.misses.filter(
        (m) =>
          history.cleared[`${a.id}:${m.blankId}`] ||
          a.review?.result?.items?.some((i) => i.blankId === m.blankId),
      ),
    })),
  };
}
export function latestPassages(history: History): Attempt[] {
  const seen = new Set<string>();
  return [...history.attempts]
    .sort((a, b) => b.timestamp - a.timestamp)
    .filter((a) => {
      if (seen.has(a.passageId)) return false;
      seen.add(a.passageId);
      return true;
    });
}
/**
 * Blanks missed in one category across the last five passages, newest first.
 * Drills are built from these. Once a category is cleared, its earlier misses
 * are used, so reviewing it still practises the same words.
 */
export function missedBlankIds(history: History, category: string): string[] {
  const misses = latestPassages(history)
    .slice(0, 5)
    .flatMap((a) =>
      a.misses
        .filter((m) => m.errorCategory === category)
        .map((m) => ({
          blankId: m.blankId,
          active: !history.cleared[`${a.id}:${m.blankId}`],
        })),
    );
  const active = misses.filter((m) => m.active);
  return (active.length ? active : misses).map((m) => m.blankId).slice(0, 10);
}
export function recordAttempt(history: History, attempt: Attempt): History {
  return {
    ...history,
    attempts: [...history.attempts.filter((a) => a.id !== attempt.id), attempt],
  };
}
export function clearCategory(history: History, category: string): History {
  const cleared = { ...history.cleared };
  latestPassages(history)
    .slice(0, 5)
    .forEach((a) =>
      a.misses.forEach((m) => {
        if (m.errorCategory === category) cleared[`${a.id}:${m.blankId}`] = 1;
      }),
    );
  return { ...history, cleared };
}
export function finishDrill(
  history: History,
  category: string,
  score: number,
  total: number,
  timestamp = Date.now(),
): History {
  const next = {
    ...history,
    drills: [...(history.drills || []), { category, score, total, timestamp }],
  };
  return score === 5 && total === 5 ? clearCategory(next, category) : next;
}
/** Where the misses behind a pattern happened, seen from the open results. */
export type PatternScope = "this-passage" | "earlier-passage" | "several";
export type Pattern = {
  category: string;
  count: number;
  totalMisses: number;
  passages: number;
  possible: boolean;
  scope: PatternScope;
  evidence: string;
  missed: string[];
};
const times = (count: number) =>
  count === 1 ? "once" : count === 2 ? "twice" : `${count} times`;
function patternEvidence(count: number, passages: number, scope: PatternScope) {
  if (scope === "several")
    return `${count} similar misses across ${passages} passages`;
  return `You missed this ${times(count)} in ${scope === "this-passage" ? "this" : "an earlier"} passage`;
}
export function findPatterns(history: History, currentId?: string): Pattern[] {
  const window = latestPassages(history).slice(0, 5);
  const current = currentId
    ? history.attempts.find((a) => a.id === currentId)
    : window[0];
  if (!current || current.score === current.total) return [];
  const active = (a: Attempt) =>
    a.misses.filter((m) => !history.cleared[`${a.id}:${m.blankId}`]);
  const groups = new Map<
    string,
    { count: number; recent: number; passages: Set<string> }
  >();
  let totalMisses = 0;
  window.forEach((a) =>
    active(a).forEach((m) => {
      totalMisses++;
      const g = groups.get(m.errorCategory) || {
        count: 0,
        recent: 0,
        passages: new Set<string>(),
      };
      g.count++;
      g.recent = Math.max(g.recent, m.timestamp);
      g.passages.add(a.passageId);
      groups.set(m.errorCategory, g);
    }),
  );
  const ranked = [...groups].sort(
    (a, b) =>
      b[1].count - a[1].count ||
      b[1].recent - a[1].recent ||
      a[0].localeCompare(b[0]),
  );
  const qualifying = ranked.filter(([, g]) => g.count >= 2).slice(0, 2);
  const chosen = qualifying.length ? qualifying : ranked.slice(0, 1);
  return chosen.map(([category, g]) => {
    const scope: PatternScope =
      g.passages.size > 1
        ? "several"
        : g.passages.has(current.passageId)
          ? "this-passage"
          : "earlier-passage";
    return {
      category,
      count: g.count,
      totalMisses,
      passages: g.passages.size,
      possible: !qualifying.length,
      scope,
      evidence: patternEvidence(g.count, g.passages.size, scope),
      missed: missedBlankIds(history, category),
    };
  });
}
// Compatibility helper for summaries that have room for only the first pattern.
export function findPattern(
  history: History,
  currentId?: string,
): Pattern | null {
  return findPatterns(history, currentId)[0] || null;
}

const drillForCategory: Record<string, string> = {
  "Word form": "noun-formation",
  "Grammar ending": "verb-inflection",
  "Grammar endings": "verb-inflection",
  Spelling: "spelling",
  "Context / meaning": "contextual-prediction",
  "Word retrieval": "academic-vocabulary",
};
/** Query string for the drill that practises one type of mistake. */
export function drillQuery(history: History, type: string): string {
  const missed = missedBlankIds(history, type);
  const skipped = latestPassages(history)
    .flatMap((a) => a.misses)
    .filter((m) => m.errorCategory === type && missed.includes(m.blankId))
    .every((m) => m.skipped);
  // A skipped adverb may be a spelling problem too, so its second group
  // practises the spelling. The API decides that from the category.
  const category =
    type === "adverb-form" && skipped
      ? "academic-vocabulary"
      : (drillForCategory[type] ??
        drillForCategory[groupOf(type)] ??
        "academic-vocabulary");
  return new URLSearchParams({
    category,
    ...(isMistakeType(type) ? { type } : {}),
    ...(missed.length ? { missed: missed.join(",") } : {}),
  }).toString();
}
