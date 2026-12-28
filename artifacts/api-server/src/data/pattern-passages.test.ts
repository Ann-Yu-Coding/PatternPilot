import assert from "node:assert/strict";
import test from "node:test";
import { patternPassages } from "./pattern-passages";
import { explainPracticeBlank } from "./practice-explanations";
import { classifyAnswer } from "../services/classify-answer";

// Rules: docs/research/complete-the-words-patterns.md §1.
for (const set of patternPassages) {
  const sentences = set.passage.split(/(?<=[.?!])\s+/);
  const hasBlank = (text: string) => text.includes("{{");

  test(`${set.id}: 10 blanks in consecutive middle sentences`, () => {
    assert.equal(set.blanks.length, 10);
    assert.ok(sentences.length >= 4 && sentences.length <= 5);
    const blanked = sentences.flatMap((s, i) => (hasBlank(s) ? [i] : []));
    assert.equal(blanked[0], 1);
    assert.ok(blanked.length <= 3);
    assert.equal(blanked.at(-1)! - blanked[0], blanked.length - 1);
    assert.equal(hasBlank(sentences.at(-1)!), false);
  });

  test(`${set.id}: every other word is blanked, skipping one-letter words`, () => {
    const words = set.passage
      .slice(set.passage.indexOf(sentences[1]))
      .split(/\s+/)
      .filter((word) => hasBlank(word) || word.replace(/\W/g, "").length > 1);
    assert.deepEqual(
      words.slice(0, 20).map(hasBlank),
      Array.from({ length: 20 }, (_, i) => i % 2 === 1),
    );
  });

  test(`${set.id}: the second half of each word is hidden`, () => {
    for (const blank of set.blanks) {
      assert.ok(blank.fullWord.length >= 2);
      assert.equal(blank.prefix.length, Math.floor(blank.fullWord.length / 2));
      assert.equal(blank.prefix + blank.answer, blank.fullWord);
    }
  });

  test(`${set.id}: every blank has its own explanation`, () => {
    for (const blank of set.blanks)
      assert.doesNotMatch(explainPracticeBlank(blank), /^The complete word is/);
  });
}

// Every input below fits the blank's letter slots, so learners can really type it.
const cases: Array<[string, string, string, string]> = [
  ["set-tidal-flats", "of", "n", "Context / meaning"],
  ["set-tidal-flats", "bays", "y", "Grammar ending"],
  ["set-tidal-flats", "community", "unal", "Word form"],
  ["set-tidal-flats", "community", "inity", "Spelling"],
  ["set-tidal-flats", "regular", "uler", "Spelling"],
  ["set-tidal-flats", "When", "at", "Context / meaning"],
  ["set-stuck-songs", "usually", "al", "Word form"],
  ["set-stuck-songs", "recently", "nt", "Word form"],
  ["set-stuck-songs", "simple", "ply", "Word form"],
  ["set-stuck-songs", "repeated", "at", "Grammar ending"],
  ["set-stuck-songs", "have", "s", "Grammar ending"],
  ["set-stuck-songs", "memories", "ry", "Grammar ending"],
  ["set-water-clocks", "containers", "iner", "Grammar ending"],
  ["set-water-clocks", "opening", "ned", "Word form"],
  ["set-water-clocks", "carefully", "ful", "Word form"],
  ["set-water-clocks", "markings", "ing", "Grammar ending"],
  ["set-water-clocks", "hours", "ur", "Grammar ending"],
  ["set-water-clocks", "frequently", "ent", "Word form"],
  ["set-water-clocks", "frequently", "antly", "Spelling"],
  ["set-water-clocks", "them", "ey", "Context / meaning"],
  ["set-water-clocks", "through", "", "Word retrieval"],
  ["set-lichens", "actually", "al", "Word form"],
  ["set-lichens", "partnership", "er", "Context / meaning"],
  ["set-lichens", "provides", "ide", "Grammar ending"],
  ["set-lichens", "uses", "e", "Grammar ending"],
  ["set-lichens", "different", "er", "Word form"],
  ["set-arches", "directs", "ect", "Grammar ending"],
  ["set-arches", "traditionally", "ional", "Word form"],
  ["set-arches", "frames", "me", "Grammar ending"],
  ["set-arches", "temporary", "urary", "Spelling"],
  ["set-self-service", "began", "gin", "Grammar ending"],
  ["set-self-service", "choose", "ice", "Word form"],
  ["set-self-service", "directly", "ct", "Word form"],
  ["set-self-service", "reduced", "uce", "Grammar ending"],
  ["set-self-service", "costs", "st", "Grammar ending"],
  ["set-cave-stone", "formations", "tion", "Grammar ending"],
  ["set-cave-stone", "slowly", "w", "Word form"],
  ["set-cave-stone", "when", "at", "Context / meaning"],
  ["set-infant-sounds", "heard", "ar", "Grammar ending"],
  ["set-infant-sounds", "narrows", "row", "Grammar ending"],
  ["set-infant-sounds", "languages", "uage", "Grammar ending"],
  ["set-infant-sounds", "have", "s", "Grammar ending"],
  ["set-keeping-food", "drying", "ed", "Grammar ending"],
  ["set-keeping-food", "removes", "ove", "Grammar ending"],
  ["set-keeping-food", "moisture", "t", "Word form"],
  ["set-rope-bridges", "ropes", "pe", "Grammar ending"],
  ["set-runners", "distance", "ant", "Word form"],
  ["set-salt", "laid", "y", "Grammar ending"],
  ["set-salt", "simple", "ply", "Word form"],
  ["set-quilts", "personal", "on", "Word form"],
  ["set-choirs", "listens", "ten", "Grammar ending"],
  ["set-owls", "sensitive", "e", "Word form"],
  ["set-dunes", "leaves", "ve", "Grammar ending"],
  ["set-smell", "processing", "ss", "Word form"],
  ["set-balance", "information", "m", "Word form"],
  ["set-habits", "activity", "ve", "Word form"],
  ["set-habits", "times", "me", "Grammar ending"],
  ["set-thought-experiments", "involves", "lve", "Grammar ending"],
  ["set-thought-experiments", "identify", "tity", "Word form"],
  ["set-fairness", "careful", "e", "Word form"],
  ["set-definitions", "really", "l", "Word form"],
  ["set-containers", "Eventually", "ual", "Word form"],
  ["set-containers", "allowed", "ow", "Grammar ending"],
  ["set-libraries", "literacy", "rate", "Word form"],
  ["set-insurance", "loss", "se", "Word form"],
  ["set-insurance", "pays", "y", "Grammar ending"],
  ["set-plastic", "are", "m", "Grammar ending"],
  ["set-hermit-crabs", "survival", "ive", "Word form"],
  ["set-beavers", "creates", "ate", "Grammar ending"],
];
test("no blank is these or those, which the collection never blanks", () => {
  const pointing = patternPassages.flatMap((set) => set.blanks)
    .filter((blank) => /^(these|those)$/i.test(blank.fullWord))
    .map((blank) => blank.id);
  assert.deepEqual(pointing, []);
});
test("typical mistakes on the new passages get the right diagnosis", () => {
  for (const [setId, word, typed, expected] of cases) {
    const blank = patternPassages
      .find((set) => set.id === setId)!
      .blanks.find((item) => item.fullWord === word)!;
    assert.ok(typed.length <= blank.missingLength, `${word}: ${typed} does not fit`);
    assert.equal(classifyAnswer(blank, typed), expected, `${blank.prefix}+${typed}`);
  }
});
