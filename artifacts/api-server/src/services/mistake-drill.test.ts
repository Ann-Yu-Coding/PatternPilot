import assert from "node:assert/strict";
import { test } from "node:test";
import { focusDrills, wordReviews } from "../data/drill-sentences";
import { patternPassages } from "../data/pattern-passages";
import { toTrainingSet } from "./diagnosis";
import {
  buildMistakeDrill,
  DRILL_LENGTH,
  focusFor,
  toPrompt,
} from "./mistake-drill";

const blanks = patternPassages.flatMap((set) => set.blanks);
const blank = (word: string) =>
  blanks.find((b) => b.fullWord.toLowerCase() === word)!;
const keys = [
  "verb-inflection",
  "noun-formation",
  "spelling",
  "academic-vocabulary",
  "contextual-prediction",
];

test("every focus has two different groups of five and every missed word has two sentences", () => {
  const all: string[] = [];
  for (const [focus, { groups }] of Object.entries(focusDrills)) {
    assert.equal(groups.length, 2, focus);
    const sentences = groups.flat();
    assert.equal(
      new Set(sentences.map((s) => toPrompt("x", s).prompt)).size,
      DRILL_LENGTH * 2,
      focus,
    );
    all.push(...sentences);
  }
  for (const [word, sentences] of Object.entries(wordReviews)) {
    assert.notEqual(sentences[0], sentences[1]);
    for (const sentence of sentences) {
      const p = toPrompt("x", sentence);
      assert.equal((p.prefix + p.answer).toLowerCase(), word);
    }
    assert.ok(blank(word), `${word} is not a passage answer`);
    all.push(...sentences);
  }
  for (const sentence of all) {
    const { parts, answer } = toPrompt("x", sentence);
    assert.ok(answer);
    assert.ok(
      parts!.find((part) => part.role === "answer")!.label,
      `No label: ${sentence}`,
    );
    assert.doesNotMatch(
      parts!.map((part) => part.text).join(""),
      /[~|{}[\]]|\s{2}/,
      sentence,
    );
  }
});

test("rules match the labels", () => {
  const rule = (sentence: string) => toPrompt("x", sentence).hint;
  assert.match(
    rule("Visitors {can|modal verb} [choose|base verb] a path."),
    /modal verbs/,
  );
  assert.match(
    rule("They {did not|helping verb} [succeed|base verb]."),
    /helping verbs/,
  );
  assert.match(
    rule("{Doctors|subject} [advise|verb] {patients|object}."),
    /Between the subject and the object/,
  );
  assert.match(rule("Bears [usually|usual + ly] sleep."), /double l/);
  assert.match(
    rule("The ship [stopped|stop → stopped]."),
    /Double the last letter/,
  );
  assert.match(
    rule("The bakers are [making|make → making] bread."),
    /Drop the final e/,
  );
  assert.match(
    rule("Many [families|family → families] moved."),
    /change y to i/,
  );
});

test("every blanked content word has a review sentence", () => {
  const small = new Set([
    "preposition",
    "conjunction",
    "pronoun",
    "determiner",
  ]);
  const missing = blanks
    .filter(
      (b) =>
        !small.has(b.partOfSpeech.toLowerCase()) &&
        !wordReviews[b.fullWord.toLowerCase()],
    )
    .map((b) => b.fullWord);
  assert.deepEqual(missing, []);
});

test("the focus follows the specific mistake, not just its category", () => {
  assert.equal(focusFor(blank("costs"), "Grammar ending"), "plural");
  assert.equal(focusFor(blank("provides"), "Grammar ending"), "agreement");
  assert.equal(focusFor(blank("reduced"), "Grammar ending"), "past");
  assert.equal(focusFor(blank("began"), "Grammar ending"), "past-irregular");
  assert.equal(focusFor(blank("heard"), "Grammar ending"), "past-irregular");
  assert.equal(focusFor(blank("have"), "Grammar ending"), "agreement");
  assert.equal(focusFor(blank("drying"), "Grammar ending"), "ing");
  assert.equal(focusFor(blank("slowly"), "Word form"), "adverb-form");
  assert.equal(focusFor(blank("temporary"), "Word form"), "adjective-form");
  assert.equal(focusFor(blank("ability"), "Word form"), "noun-form");
  assert.equal(focusFor(blank("choose"), "Word form"), "verb-form");
  assert.equal(focusFor(blank("simple"), "Word form"), "le-ly");
  assert.equal(focusFor(blank("carefully"), "Spelling"), "spell-ly");
  assert.equal(focusFor(blank("communities"), "Spelling"), "spell-y-i");
  assert.equal(focusFor(blank("shoppers"), "Spelling"), "spell-double");
  assert.equal(focusFor(blank("making"), "Spelling"), "spell-e");
  assert.equal(focusFor(blank("temporary"), "Spelling"), "spell-vowels");
  assert.equal(focusFor(blank("of"), "Context / meaning"), "of-on-or");
  assert.equal(focusFor(blank("they"), "Word retrieval"), "th-words");
  assert.equal(focusFor(blank("despite"), "Word retrieval"), "prepositions");
});

test("every blank gives a repeatable five-sentence drill that hides its answers", () => {
  for (const key of keys)
    for (const missed of [
      ...blanks.map((b) => [b]),
      ...patternPassages.map((s) => s.blanks),
    ]) {
      for (const group of [1, 2, 3]) {
        const drill = buildMistakeDrill(key, missed, group)!;
        assert.deepEqual(buildMistakeDrill(key, missed, group), drill);
        assert.equal(
          drill.prompts.length,
          DRILL_LENGTH,
          `${key} ${missed[0].id}`,
        );
        assert.equal(
          new Set(drill.prompts.map((p) => p.id)).size,
          DRILL_LENGTH,
        );
        assert.equal(
          new Set(drill.prompts.map((p) => p.prompt)).size,
          DRILL_LENGTH,
        );
        toTrainingSet(drill).prompts.forEach((shown, i) => {
          const word = (
            drill.prompts[i].prefix + drill.prompts[i].answer
          ).toLowerCase();
          assert.ok(
            !("answer" in shown) && !("hint" in shown) && !("parts" in shown),
          );
          if (word.length > 3)
            assert.ok(
              !`${shown.id} ${shown.prompt}`
                .toLowerCase()
                .split(/[^a-z]+/)
                .includes(word),
              `${word} is visible`,
            );
        });
      }
    }
});

test("no missed blanks or an unknown category uses the general drill", () => {
  assert.equal(buildMistakeDrill("noun-formation", []), null);
  assert.equal(buildMistakeDrill("nope", [blanks[0]]), null);
});

test("another group brings new sentences for the same mistake", () => {
  const ids = (group: number) =>
    buildMistakeDrill("noun-formation", [blank("simple")], group)!.prompts;
  const first = ids(1),
    second = ids(2);
  assert.equal(
    first.filter((p) => second.some((q) => q.prompt === p.prompt)).length,
    0,
  );
  for (const group of [first, second])
    assert.equal(
      group.filter((p) => p.prefix + p.answer === "simple").length,
      1,
    );
  assert.deepEqual(
    ids(3)
      .map((p) => p.prompt)
      .sort(),
    first.map((p) => p.prompt).sort(),
  );
});

test("a skipped adverb practises the form first, then the spelling", () => {
  const title = (group: number) =>
    buildMistakeDrill("academic-vocabulary", [blank("carefully")], group)!
      .learningTitle;
  assert.equal(title(1), "adverbs in -ly");
  assert.equal(title(2), "spelling -ly endings");
});

test("a skipped word with a clear ending goes to that ending's type", () => {
  const type = (word: string) => focusFor(blank(word), "Word retrieval");
  assert.equal(type("shoppers"), "plural");
  assert.equal(type("provides"), "agreement");
  assert.equal(type("reduced"), "past");
  assert.equal(type("began"), "past-irregular");
  assert.equal(type("directly"), "adverb-form");
  assert.equal(type("useful"), "adjective-form");
  assert.equal(type("ability"), "noun-form");
  assert.equal(type("store"), "academic-words");
  assert.equal(type("open"), "academic-words");
});

test("a drill for one type practises only that type", () => {
  const missed = [blank("costs"), blank("laid")];
  for (const group of [1, 2]) {
    const drill = buildMistakeDrill("verb-inflection", missed, group, "plural")!;
    assert.equal(drill.learningTitle, "one or more than one");
    assert.ok(drill.prompts.every((p) => /^(review|focus-plural)-/.test(p.id)));
  }
  const skipped = (group: number) =>
    buildMistakeDrill("academic-vocabulary", [blank("carefully")], group, "adverb-form")!.learningTitle;
  assert.deepEqual([skipped(1), skipped(2)], ["adverbs in -ly", "spelling -ly endings"]);
});
