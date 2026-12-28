import assert from "node:assert/strict";
import { it } from "node:test";
import { emptyHistory, recordAttempt, type Attempt } from "./practice-history";
import { PASSAGE_GROUPS, SEEDED_PASSAGE_ORDER } from "./product-config";
import { remainingFree, canOpenPassage, nextPassageId } from "./free-practice";
const a = (id: string, passageId: string): Attempt => ({
  id,
  passageId,
  title: passageId,
  timestamp: Number(id),
  score: 5,
  total: 8,
  elapsed: 30,
  misses: [],
});
it("counts unique completed passages, keeps retries free and follows seeded order", () => {
  let h = emptyHistory();
  assert.equal(remainingFree(h), 2);
  assert.equal(nextPassageId(h), "set-tidal-flats");
  h = recordAttempt(h, a("1", "set-stuck-songs"));
  assert.equal(nextPassageId(h), "set-tidal-flats");
  h = recordAttempt(h, a("2", "set-stuck-songs"));
  assert.equal(remainingFree(h), 1);
  h = recordAttempt(h, a("3", "set-tidal-flats"));
  assert.equal(remainingFree(h), 0);
  assert.equal(canOpenPassage(h, "set-stuck-songs"), true);
  assert.equal(canOpenPassage(h, "set-salt"), false);
  assert.equal(nextPassageId(h), "set-salt");
});
it("opens every passage after joining the waitlist", () => {
  let h = recordAttempt(emptyHistory(), a("1", "set-tidal-flats"));
  h = recordAttempt(h, a("2", "set-stuck-songs"));
  assert.equal(canOpenPassage(h, "set-salt", false), false);
  assert.equal(canOpenPassage(h, "set-salt", true), true);
  assert.equal(remainingFree(h, true), Infinity);
});
it("puts every learner-facing passage in exactly one menu group", () => {
  assert.deepEqual(
    PASSAGE_GROUPS.flatMap((group) => group.ids).sort(),
    [...SEEDED_PASSAGE_ORDER].sort(),
  );
});
