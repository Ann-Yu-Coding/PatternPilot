import { blankToken, makeBlankId, type Blank, type PracticeSet } from "./patternpilot";

/**
 * Original passages built from the construction rules in
 * docs/research/complete-the-words-patterns.md §1. pattern-passages.test.ts
 * enforces those rules, so a new passage that breaks them fails the tests.
 *
 * Write the full passage with each blanked word in [brackets]; the visible
 * prefix (first half, rounded down) and the hidden letters are derived.
 */
type Word = {
  word: string;
  pos: string;
  lemma?: string;
  family?: string;
  root?: string;
  suffix?: string;
  skill: string;
};
type Source = Pick<PracticeSet, "id" | "title" | "topic" | "difficulty"> & {
  text: string;
  words: Word[];
};

const GRAMMAR = "verb tense / inflection";
const FORM = "word formation";
const CONTEXT = "contextual prediction";
const VOCABULARY = "academic vocabulary";

function build({ text, words, ...set }: Source): PracticeSet {
  const blanks: Blank[] = [];
  const passage = text.replace(/\[([A-Za-z]+)\]/g, (_, fullWord: string) => {
    const word = words[blanks.length];
    if (word?.word !== fullWord)
      throw new Error(`${set.id}: expected metadata for ${fullWord}`);
    const prefix = fullWord.slice(0, Math.floor(fullWord.length / 2));
    const answer = fullWord.slice(prefix.length);
    const lemma = word.lemma ?? fullWord.toLowerCase();
    const id = makeBlankId(set.id, `b${blanks.length + 1}`);
    blanks.push({
      id,
      order: blanks.length + 1,
      prefix,
      missingLength: answer.length,
      fullWord,
      answer,
      lemma,
      partOfSpeech: word.pos,
      wordFamily: word.family ?? lemma,
      root: word.root ?? lemma,
      linguisticPrefix: "",
      suffix: word.suffix ?? "",
      errorCategory: word.skill,
      tags: [word.skill],
    });
    return prefix + blankToken(id);
  });
  if (blanks.length !== words.length)
    throw new Error(`${set.id}: unused blank metadata`);
  return {
    ...set,
    estimatedMinutes: 3,
    blankCount: blanks.length,
    published: true,
    sourceLabel: "Pattern Study original",
    updatedAt: "2026-12-23",
    passage,
    blanks,
  };
}

export const patternPassages: PracticeSet[] = [
  build({
    id: "set-tidal-flats",
    title: "Life on the tidal flats",
    topic: "Environmental science",
    difficulty: "Core",
    text: "Tidal flats are wide areas of mud and sand that the sea usually covers twice a day. These [regular] movements [of] water [carry] nutrients [into] shallow [bays] and [support] a rich [community] of [small] animals. [When] the [water] retreats, birds arrive to feed on the exposed mud. The flats also slow down waves and help protect nearby towns from storms.",
    words: [
      { word: "regular", pos: "adjective", family: "regular regularly regularity", skill: VOCABULARY },
      { word: "of", pos: "preposition", skill: CONTEXT },
      { word: "carry", pos: "verb", skill: GRAMMAR },
      { word: "into", pos: "preposition", skill: CONTEXT },
      { word: "bays", pos: "noun", lemma: "bay", suffix: "s", skill: "plural" },
      { word: "support", pos: "verb", family: "support supportive supportively", skill: GRAMMAR },
      { word: "community", pos: "noun", family: "community communal", skill: VOCABULARY },
      { word: "small", pos: "adjective", skill: CONTEXT },
      { word: "When", pos: "conjunction", skill: CONTEXT },
      { word: "water", pos: "noun", skill: CONTEXT },
    ],
  }),
  build({
    id: "set-stuck-songs",
    title: "Why songs get stuck in your head",
    topic: "Psychology",
    difficulty: "Core",
    text: "Many people have had a short piece of music repeat in their minds for hours. This [common] experience [usually] involves a [simple] melody [that] listeners [have] heard [recently]. Researchers [suggest] that [repeated] exposure [and] emotional [memories] can both trigger the effect. The tune often returns when the mind is wandering, for example during a walk or a routine task. For most people, the experience is harmless and fades without any effort.",
    words: [
      { word: "common", pos: "adjective", family: "common commonly", skill: VOCABULARY },
      { word: "usually", pos: "adverb", lemma: "usual", family: "usual usually", root: "usual", suffix: "ly", skill: FORM },
      { word: "simple", pos: "adjective", family: "simple simply simplicity simplify", skill: FORM },
      { word: "that", pos: "pronoun", skill: CONTEXT },
      { word: "have", pos: "verb", skill: GRAMMAR },
      { word: "recently", pos: "adverb", lemma: "recent", family: "recent recently", root: "recent", suffix: "ly", skill: FORM },
      { word: "suggest", pos: "verb", family: "suggest suggestion suggestive", skill: GRAMMAR },
      { word: "repeated", pos: "verb", lemma: "repeat", family: "repeat repetition repetitive", root: "repeat", suffix: "ed", skill: GRAMMAR },
      { word: "and", pos: "conjunction", skill: CONTEXT },
      { word: "memories", pos: "noun", lemma: "memory", family: "memory memorize memorable", root: "memor", suffix: "ies", skill: "plural" },
    ],
  }),
  build({
    id: "set-water-clocks",
    title: "Telling time with water",
    topic: "History",
    difficulty: "Stretch",
    text: "Before mechanical clocks existed, many ancient societies measured time by watching water flow. Simple [containers] released [liquid] gradually [through] a narrow [opening], while [carefully] placed [markings] showed [the] passing [hours]. Officials [frequently] used [them] to limit speeches in the courts of ancient Athens. Water clocks were not perfect, because the flow changed as the water level fell and as the temperature shifted. Even so, they remained useful for centuries, especially at night when sundials could not work.",
    words: [
      { word: "containers", pos: "noun", lemma: "container", family: "contain container containment", root: "contain", suffix: "er+s", skill: "plural" },
      { word: "liquid", pos: "noun", skill: VOCABULARY },
      { word: "through", pos: "preposition", skill: CONTEXT },
      { word: "opening", pos: "noun", family: "open opening openly", root: "open", suffix: "ing", skill: FORM },
      { word: "carefully", pos: "adverb", lemma: "careful", family: "care careful carefully careless carelessly", root: "care", suffix: "ful+ly", skill: FORM },
      { word: "markings", pos: "noun", lemma: "marking", family: "mark marking marker", root: "mark", suffix: "ing+s", skill: "plural" },
      { word: "the", pos: "determiner", skill: CONTEXT },
      { word: "hours", pos: "noun", lemma: "hour", family: "hour hourly", root: "hour", suffix: "s", skill: "plural" },
      { word: "frequently", pos: "adverb", lemma: "frequent", family: "frequent frequently frequency", root: "frequent", suffix: "ly", skill: FORM },
      { word: "them", pos: "pronoun", skill: CONTEXT },
    ],
  }),
];
