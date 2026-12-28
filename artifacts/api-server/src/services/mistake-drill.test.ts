import assert from "node:assert/strict";
import { test } from "node:test";
import { focusDrills, wordReviews } from "../data/drill-sentences";
import { patternPassages } from "../data/pattern-passages";
import { toTrainingSet } from "./diagnosis";
import { buildMistakeDrill, DRILL_LENGTH, focusFor, toPrompt } from "./mistake-drill";

const blanks = patternPassages.flatMap((set) => set.blanks);
const blank = (word: string) => blanks.find((b) => b.fullWord.toLowerCase() === word)!;
const keys = ["verb-inflection", "noun-formation", "spelling", "academic-vocabulary", "contextual-prediction"];

test("every drill sentence is valid and each focus has five", () => {
  for (const [focus, { sentences }] of Object.entries(focusDrills)) {
    assert.equal(sentences.length, DRILL_LENGTH, focus);
    sentences.forEach((s, i) => assert.ok(toPrompt(`${focus}-${i}`, s).answer));
  }
  for (const [word, sentence] of Object.entries(wordReviews)) {
    const p = toPrompt("x", sentence);
    assert.equal((p.prefix + p.answer).toLowerCase(), word);
    assert.ok(blank(word), `${word} is not a passage answer`);
  }
});

test("every blanked content word has a review sentence", () => {
  const small = new Set(["preposition", "conjunction", "pronoun", "determiner"]);
  const missing = blanks
    .filter((b) => !small.has(b.partOfSpeech.toLowerCase()) && !wordReviews[b.fullWord.toLowerCase()])
    .map((b) => b.fullWord);
  assert.deepEqual(missing, []);
});

test("the focus follows the specific mistake, not just its category", () => {
  assert.equal(focusFor(blank("costs"), "Grammar ending"), "plural");
  assert.equal(focusFor(blank("provides"), "Grammar ending"), "agreement");
  assert.equal(focusFor(blank("reduced"), "Grammar ending"), "past");
  assert.equal(focusFor(blank("began"), "Grammar ending"), "past");
  assert.equal(focusFor(blank("heard"), "Grammar ending"), "past");
  assert.equal(focusFor(blank("have"), "Grammar ending"), "agreement");
  assert.equal(focusFor(blank("drying"), "Grammar ending"), "ing");
  assert.equal(focusFor(blank("slowly"), "Word form"), "adverb-form");
  assert.equal(focusFor(blank("temporary"), "Word form"), "adjective-form");
  assert.equal(focusFor(blank("ability"), "Word form"), "noun-form");
  assert.equal(focusFor(blank("choose"), "Word form"), "verb-form");
  assert.equal(focusFor(blank("temporary"), "Spelling"), "spelling");
});

test("every blank gives a repeatable five-sentence drill that hides its answers", () => {
  for (const key of keys) for (const missed of [...blanks.map((b) => [b]), ...patternPassages.map((s) => s.blanks)]) {
    const drill = buildMistakeDrill(key, missed)!;
    assert.deepEqual(buildMistakeDrill(key, missed), drill);
    assert.equal(drill.prompts.length, DRILL_LENGTH, `${key} ${missed[0].id}`);
    assert.equal(new Set(drill.prompts.map((p) => p.id)).size, DRILL_LENGTH);
    assert.equal(new Set(drill.prompts.map((p) => p.prefix + p.answer)).size, DRILL_LENGTH);
    toTrainingSet(drill).prompts.forEach((shown, i) => {
      const word = (drill.prompts[i].prefix + drill.prompts[i].answer).toLowerCase();
      assert.ok(!("answer" in shown) && !("hint" in shown));
      if (word.length > 3) assert.ok(!`${shown.id} ${shown.prompt}`.toLowerCase().split(/[^a-z]+/).includes(word), `${word} is visible`);
    });
  }
});

test("no missed blanks or an unknown category uses the general drill", () => {
  assert.equal(buildMistakeDrill("noun-formation", []), null);
  assert.equal(buildMistakeDrill("nope", [blanks[0]]), null);
});
