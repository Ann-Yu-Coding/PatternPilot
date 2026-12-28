import assert from "node:assert/strict";
import { it } from "node:test";
import {
  emptyHistory,
  recordAttempt,
  findPattern,
  findPatterns,
  finishDrill,
  clearCategory,
  latestPassages,
  missedBlankIds,
  type Attempt,
} from "./practice-history";
function attempt(
  id: string,
  passageId: string,
  timestamp: number,
  categories: string[],
): Attempt {
  return {
    id,
    passageId,
    title: passageId,
    timestamp,
    score: 8 - categories.length,
    total: 8,
    elapsed: 20,
    misses: categories.map((errorCategory, i) => ({
      blankId: `${passageId}-${i}`,
      passageId,
      errorCategory,
      timestamp,
    })),
  };
}
it("finds a repeated category within one passage", () => {
  const h = recordAttempt(
    emptyHistory(),
    attempt("1", "a", 10, ["Word form", "Word form"]),
  );
  assert.deepEqual(findPattern(h), {
    category: "Word form",
    count: 2,
    totalMisses: 2,
    passages: 1,
    possible: false,
    scope: "this-passage",
    evidence: "You missed this twice in this passage",
    missed: ["a-0", "a-1"],
  });
});
it("finds a pattern across passages", () => {
  const h = recordAttempt(
    recordAttempt(emptyHistory(), attempt("1", "a", 10, ["Spelling"])),
    attempt("2", "b", 20, ["Spelling"]),
  );
  assert.equal(findPattern(h)?.count, 2);
  assert.equal(findPattern(h)?.passages, 2);
});
it("single miss is a possible pattern", () => {
  assert.equal(
    findPattern(
      recordAttempt(emptyHistory(), attempt("1", "a", 10, ["Word form"])),
    )?.possible,
    true,
  );
});
it("breaks pattern ties by recency, then possible ties by latest occurrence", () => {
  let h = recordAttempt(
    emptyHistory(),
    attempt("1", "a", 10, ["Spelling", "Spelling"]),
  );
  h = recordAttempt(h, attempt("2", "b", 20, ["Word form", "Word form"]));
  assert.equal(findPattern(h)?.category, "Word form");
  h = recordAttempt(emptyHistory(), attempt("1", "a", 10, ["Spelling"]));
  h = recordAttempt(h, attempt("2", "b", 20, ["Word form"]));
  assert.equal(findPattern(h)?.category, "Word form");
});
it("a retry replaces evidence but preserves progress", () => {
  let h = recordAttempt(
    emptyHistory(),
    attempt("1", "a", 10, ["Word form", "Word form"]),
  );
  h = recordAttempt(h, attempt("2", "a", 20, ["Spelling"]));
  assert.equal(findPattern(h)?.category, "Spelling");
  assert.equal(findPattern(h)?.count, 1);
  assert.equal(h.attempts.length, 2);
  assert.equal(latestPassages(h).length, 1);
});
it("perfect drill clears earlier category evidence but preserves scores and future misses", () => {
  let h = recordAttempt(emptyHistory(), attempt("1", "a", 10, ["Word form"]));
  h = clearCategory(h, "Word form");
  assert.equal(findPattern(h), null);
  assert.equal(h.attempts[0].score, 7);
  h = recordAttempt(h, attempt("2", "b", 20, ["Word form"]));
  assert.equal(findPattern(h)?.count, 1);
});
it("an all-correct current passage suppresses historical patterns", () => {
  let h = recordAttempt(
    emptyHistory(),
    attempt("1", "a", 10, ["Spelling", "Spelling"]),
  );
  h = recordAttempt(h, attempt("2", "b", 20, []));
  assert.equal(findPattern(h), null);
});
it("only the last five distinct passages contribute and repeated recording is idempotent", () => {
  let h = emptyHistory();
  for (let i = 1; i <= 6; i++)
    h = recordAttempt(
      h,
      attempt(String(i), String(i), i, [i === 1 ? "Old" : "Word form"]),
    );
  assert.equal(findPattern(h)?.count, 5);
  h = recordAttempt(h, attempt("6", "6", 6, ["Word form"]));
  assert.equal(h.attempts.length, 6);
});

it("caps cards at two and uses count then latest seen, never weighting", () => {
  let h = emptyHistory();
  h = recordAttempt(
    h,
    attempt("1", "a", 10, ["Spelling", "Spelling", "Spelling"]),
  );
  h = recordAttempt(h, attempt("2", "b", 20, ["Word form", "Word form"]));
  h = recordAttempt(
    h,
    attempt("3", "c", 30, ["Grammar ending", "Grammar ending"]),
  );
  assert.deepEqual(
    findPatterns(h).map((p) => p.category),
    ["Spelling", "Grammar ending"],
  );
});
it("only 5/5 clears the selected category in the latest-five window", () => {
  let h = emptyHistory();
  for (let i = 1; i <= 6; i++)
    h = recordAttempt(
      h,
      attempt(String(i), String(i), i, ["Word form", "Spelling"]),
    );
  assert.deepEqual(finishDrill(h, "Word form", 4, 5).cleared, h.cleared);
  assert.deepEqual(finishDrill(h, "Word form", 4, 4).cleared, h.cleared);
  const cleared = finishDrill(h, "Word form", 5, 5);
  assert.equal(cleared.cleared["1:1-0"], undefined);
  assert.equal(cleared.cleared["2:2-0"], 1);
  assert.equal(cleared.cleared["2:2-1"], undefined);
  assert.deepEqual(
    findPatterns(cleared).map((p) => p.category),
    ["Spelling"],
  );
});

it("actual Spelling diagnoses on Word-form blanks produce a Spelling pattern", async () => {
  const { mistakeTypeOf } = await import("./mistake-types");
  const results = [
    {
      missCategory: "Spelling",
      mistakeType: "spell-vowels",
      fullWord: "resilience",
    },
    {
      missCategory: "Spelling",
      mistakeType: "spell-vowels",
      fullWord: "vulnerable",
    },
  ];
  let h = emptyHistory();
  results.forEach((item, i) => {
    h = recordAttempt(
      h,
      attempt(String(i), String(i), i + 1, [mistakeTypeOf(item)!]),
    );
  });
  assert.equal(findPattern(h)?.category, "spell-vowels");
  assert.equal(findPattern(h)?.passages, 2);
  assert.equal(mistakeTypeOf({ fullWord: "a", missCategory: null }), null);
  assert.equal(mistakeTypeOf({ fullWord: "a" }), null); // Never infer a legacy result's category from its skill.
});

it("drills use the newest active misses in the category, or the cleared ones on review", () => {
  let h = recordAttempt(
    emptyHistory(),
    attempt("1", "a", 10, ["Spelling", "Word form"]),
  );
  h = recordAttempt(h, attempt("2", "b", 20, ["Word form"]));
  assert.deepEqual(missedBlankIds(h, "Word form"), ["b-0", "a-1"]);
  h = clearCategory(h, "Word form");
  assert.deepEqual(missedBlankIds(h, "Word form"), ["b-0", "a-1"]);
  h = recordAttempt(h, attempt("3", "c", 30, ["Word form"]));
  assert.deepEqual(missedBlankIds(h, "Word form"), ["c-0"]);
});
it("says whether misses came from this passage, an earlier one or several", () => {
  const attempt = (id: string, misses: number, passageId = id): Attempt => ({
    id,
    passageId,
    title: id,
    timestamp: Number(id),
    score: 9 - misses,
    total: 10,
    elapsed: 20,
    misses: Array.from({ length: misses }, (_, i) => ({
      blankId: `${id}-${i}`,
      errorCategory: "Spelling",
      passageId,
      timestamp: Number(id),
    })),
  });
  let h = recordAttempt(emptyHistory(), attempt("1", 3));
  assert.equal(findPatterns(h, "1")[0].evidence, "You missed this 3 times in this passage");
  h = recordAttempt(h, attempt("2", 0));
  assert.equal(findPatterns(h, "2")[0].evidence, "You missed this 3 times in an earlier passage");
  h = recordAttempt(h, attempt("3", 1));
  assert.equal(findPatterns(h, "3")[0].evidence, "4 similar misses across 2 passages");
});
