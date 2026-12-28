import assert from "node:assert/strict";
import { it } from "node:test";
import { emptyHistory, type History } from "./practice-history";
import { reachedEvents } from "./usage";

const history = (ids: string[], drills = 0): History =>
  ({
    ...emptyHistory(),
    attempts: ids.map((passageId, i) => ({ id: `a${i}`, passageId })),
    drills: Array.from({ length: drills }, () => ({})),
  }) as unknown as History;

it("counts nothing until practice is opened", () => {
  assert.deepEqual(reachedEvents([], history(["a", "b"], 1)), []);
});
it("counts different passages, not repeats, and drills separately", () => {
  assert.deepEqual(reachedEvents(["opened"], history(["a", "a"], 2)), [
    "opened",
    "passage1",
    "drill",
  ]);
});
it("keeps the funnel in order", () => {
  // Joined from the homepage without clicking the price.
  assert.deepEqual(
    reachedEvents(["opened", "seen", "joined"], history(["a", "b", "c"])),
    ["opened", "passage1", "passage2", "seen"],
  );
  // The price page was opened directly, before two passages.
  assert.deepEqual(reachedEvents(["opened", "seen"], history(["a"])), [
    "opened",
    "passage1",
  ]);
  assert.equal(
    reachedEvents(
      ["opened", "seen", "clicked", "joined"],
      history(["a", "b", "c"]),
    ).at(-1),
    "passage3",
  );
});
