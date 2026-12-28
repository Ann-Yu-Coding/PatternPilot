import type { PracticeSet, PracticeResult } from "@workspace/api-client-react";
export type Miss = {
  blankId: string;
  errorCategory: string;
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
export function missCategory(item: {
  missCategory?: string | null;
}): string | null {
  return item.missCategory ?? null;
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

export const drillForCategory: Record<string, string> = {
  "Word form": "noun-formation",
  "Grammar ending": "verb-inflection",
  Spelling: "spelling",
  "Context / meaning": "contextual-prediction",
  "Word retrieval": "academic-vocabulary",
};
export const feedbackForCategory: Record<string, string> = {
  "Word form": "Use the words around the gap to choose the word’s form.",
  "Grammar ending": "Check who does the action and when it happens.",
  Spelling: "Check the letters where the beginning meets the ending.",
  "Context / meaning": "Read the whole sentence before choosing the word.",
  "Word retrieval": "Try the surrounding sentence when a word holds you up.",
};
