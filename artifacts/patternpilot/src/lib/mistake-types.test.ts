import assert from "node:assert/strict";
import { it } from "node:test";
import { focusDrills } from "../../../api-server/src/data/drill-sentences";
import { MISTAKE_GROUPS, groupOf, mistakeTypeOf, typeFromCategory, typeLabel } from "./mistake-types";
import {
  drillQuery,
  emptyHistory,
  finishDrill,
  recordAttempt,
  withKnownWords,
  withSpecificTypes,
  type Attempt,
} from "./practice-history";
import { mistakeGroups, quietLines, progressPatterns } from "./progress";

type Answer = [id: string, prefix: string, word: string, typed: string, type: string];
const attempt = (id: string, answers: Answer[], timestamp = Number(id)): Attempt =>
  ({
    id,
    passageId: `p${id}`,
    title: id,
    timestamp,
    score: 10 - answers.length,
    total: 10,
    elapsed: 20,
    review: {
      elapsed: 20,
      set: { blanks: answers.map(([blankId, prefix]) => ({ id: blankId, prefix })) },
      result: {
        items: answers.map(([blankId, , fullWord, submitted]) => ({ blankId, fullWord, submitted })),
      },
    },
    misses: answers.map(([blankId, , , typed, errorCategory]) => ({
      blankId,
      errorCategory,
      skipped: !typed,
      passageId: `p${id}`,
      timestamp,
    })),
  }) as unknown as Attempt;

it("the five groups hold every drill type once, with the drill's own label", () => {
  const types = MISTAKE_GROUPS.flatMap((g) => Object.entries(g.types));
  assert.deepEqual(types.map(([key]) => key).sort(), Object.keys(focusDrills).sort());
  for (const [key, label] of types)
    assert.equal(label.toLowerCase(), focusDrills[key as keyof typeof focusDrills].label.toLowerCase());
});

it("old results get a specific type only when the word settles it", () => {
  assert.equal(typeFromCategory("Spelling", "carefully"), "spell-ly");
  assert.equal(typeFromCategory("Word retrieval", "This"), "th-words");
  assert.equal(typeFromCategory("Grammar ending", "costs"), "Grammar ending");
  assert.equal(typeLabel("Grammar ending"), "Grammar endings");
  assert.equal(groupOf("Word retrieval"), "Vocabulary");
  assert.equal(mistakeTypeOf({ fullWord: "carefully", missCategory: "Word form" }), "adverb-form");
});

it("saved practice moves to specific types, but cleared mistakes stay cleared", () => {
  let h = recordAttempt(
    emptyHistory(),
    attempt("1", [
      ["b1", "care", "carefully", "", "Word retrieval"],
      ["b2", "th", "this", "at", "Spelling"],
    ]),
  );
  h = finishDrill(h, "Spelling", 5, 5, 2);
  const moved = withSpecificTypes(h);
  assert.deepEqual(moved.attempts[0].misses.map((m) => m.errorCategory), ["adverb-form", "Spelling"]);
  assert.deepEqual(progressPatterns(moved).map((p) => [p.category, p.status]), [
    ["adverb-form", "Possible pattern"],
    ["Spelling", "Cleared"],
  ]);
  assert.deepEqual(withSpecificTypes(moved), moved);
});

it("groups count active misses and a perfect drill clears only its own type", () => {
  let h = recordAttempt(
    emptyHistory(),
    attempt("1", [
      ["b1", "co", "costs", "st", "plural"],
      ["b2", "la", "laid", "y", "past-irregular"],
      ["b3", "th", "the", "", "th-words"],
    ]),
  );
  const counts = () => mistakeGroups(progressPatterns(h)).map((g) => [g.name, g.count]);
  assert.deepEqual(counts().slice(0, 2), [["Grammar endings", 2], ["Small words", 1]]);
  assert.equal(counts().length, 5);
  h = finishDrill(h, "plural", 5, 5, 2);
  assert.deepEqual(counts().slice(0, 2), [["Grammar endings", 1], ["Small words", 1]]);
});

it("old mistakes without a saved word are hidden, but scores and cleared ones stay", () => {
  const old = (id: string, category: string) => {
    const { review: _, ...rest } = attempt(id, [["b1", "co", "costs", "", category]]);
    return rest;
  };
  let h = recordAttempt(emptyHistory(), old("1", "Spelling"));
  h = finishDrill(h, "Spelling", 5, 5, 2);
  h = recordAttempt(h, old("3", "Grammar ending"));
  h = recordAttempt(h, attempt("4", [["b1", "co", "costs", "st", "plural"]]));
  const shown = withKnownWords(h);
  assert.deepEqual(progressPatterns(shown).map((p) => [p.category, p.status]), [
    ["plural", "Possible pattern"],
    ["Spelling", "Cleared"],
  ]);
  assert.deepEqual(shown.attempts.map((a) => a.score), [9, 9, 9]);
  assert.equal(h.attempts[1].misses.length, 1);
});

it("a drill link names its type, and a skipped adverb keeps its spelling group", () => {
  const link = (typed: string) =>
    Object.fromEntries(
      new URLSearchParams(
        drillQuery(
          recordAttempt(emptyHistory(), attempt("1", [["s__b1", "dire", "directly", typed, "adverb-form"]])),
          "adverb-form",
        ),
      ),
    );
  assert.deepEqual(link(""), { category: "academic-vocabulary", type: "adverb-form", missed: "s__b1" });
  assert.equal(link("ct").category, "noun-formation");
});

it("a group is never shown as both missed and cleared", () => {
  const pattern = (category: string, status: string) =>
    ({ category, status, count: 1, drills: [] }) as unknown as Parameters<typeof quietLines>[0][number];
  const lines = quietLines([
    pattern("academic-words", "Pattern"),
    pattern("academic-vocabulary", "Cleared"),
    pattern("plural", "Cleared"),
  ]);
  assert.deepEqual(lines.cleared, ["One or more than one"]);
  assert.ok(!lines.clean.includes("Vocabulary"));
  assert.ok(!lines.clean.includes("Grammar endings"));
  assert.ok(lines.clean.includes("Spelling"));
});
