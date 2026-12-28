import type { Blank } from "../data/patternpilot";
import { drillRules, focusDrills, wordReviews, type Focus } from "../data/drill-sentences";
import type { MissCategory } from "./classify-answer";
import { getLearningContent, type LearningContent, type WeaknessKey } from "./diagnosis";

export const DRILL_LENGTH = 5;
const MAX_REVIEW_WORDS = 2;

const categoryForKey: Partial<Record<WeaknessKey, MissCategory>> = {
  "verb-inflection": "Grammar ending",
  "noun-formation": "Word form",
  spelling: "Spelling",
  "academic-vocabulary": "Word retrieval",
  "contextual-prediction": "Context / meaning",
};

const lookAlikes: [Focus, string][] = [
  ["of-on-or", "of on or"],
  ["and-as-at", "and as at any are"],
  ["th-words", "the that them they this their than these those"],
];
const functionWordFocus: Record<string, Focus> = {
  preposition: "prepositions",
  conjunction: "connectors",
  pronoun: "reference-words",
  determiner: "reference-words",
};

/** Which part of the spelling is hard, judged from the word itself. */
function spellingFocus(word: string, lemma: string, pos: string): Focus {
  if (pos === "adverb" && word.endsWith("ly")) return "spell-ly";
  if (lemma.endsWith("y") && word !== lemma && /i(es|ed|er|est)$/.test(word)) return "spell-y-i";
  if (lemma.endsWith("e") && word !== lemma && /(ing|ed)$/.test(word)) return "spell-e";
  if (/([bcdfgmnprt])\1/.test(word)) return "spell-double";
  return "spell-vowels";
}

function endingFocus(blank: Blank, pos: string, word: string, lemma: string): Focus {
  if (pos === "noun") return "plural";
  if (blank.suffix === "ing") return "ing";
  if (blank.suffix === "ed") return "past";
  // Forms such as began and heard have no -ed.
  if (pos === "verb" && word !== lemma && !word.endsWith("s") && word !== "are") return "past-irregular";
  return "agreement";
}

/** The specific skill a missed blank needs, given what kind of mistake it was. */
export function focusFor(blank: Blank, category: MissCategory): Focus {
  const pos = blank.partOfSpeech.trim().toLowerCase();
  const word = blank.fullWord.toLowerCase();
  const lemma = blank.lemma.toLowerCase();
  if (category === "Spelling") return spellingFocus(word, lemma, pos);
  if (category === "Grammar ending") return endingFocus(blank, pos, word, lemma);
  if (category === "Word form") {
    if (pos === "adjective") return word.endsWith("le") ? "le-ly" : "adjective-form";
    if (pos === "adverb") return "adverb-form";
    if (pos === "verb") return "verb-form";
    return "noun-form";
  }
  const lookAlike = lookAlikes.find(([, words]) => words.split(" ").includes(word));
  if (lookAlike) return lookAlike[0];
  if (functionWordFocus[pos]) return functionWordFocus[pos];
  if (category === "Context / meaning") return "context-clues";
  // A skipped or unrecognised word: a clear ending is what there is to learn.
  if (word !== lemma && (pos === "verb" || (pos === "noun" && word.endsWith("s")))) return endingFocus(blank, pos, word, lemma);
  if (pos === "adverb" && word.endsWith("ly")) return "adverb-form";
  if (pos === "adjective" && blank.suffix) return "adjective-form";
  if (pos === "noun" && blank.suffix) return "noun-form";
  return "academic-words";
}

/**
 * A skipped adverb doesn't say whether the form or the spelling was the
 * problem, so the first group practises the form and the second the spelling.
 */
function focusForGroup(blank: Blank, category: MissCategory, second: boolean, only?: Focus): Focus {
  const focus = only ?? focusFor(blank, category);
  return second && category === "Word retrieval" && focus === "adverb-form" ? "spell-ly" : focus;
}

type Prompt = LearningContent["prompts"][number];

export function toPrompt(id: string, source: string): Prompt {
  const parts = source
    .replace(/^~/, "")
    .split(/(\{[^}]+\}|\[[^\]]+\])/)
    .filter(Boolean)
    .map((piece) => {
      if (!/^[{[]/.test(piece)) return { text: piece };
      const [text, label] = piece.slice(1, -1).split("|");
      return { text, label, role: piece[0] === "[" ? ("answer" as const) : ("clue" as const) };
    });
  const answers = parts.filter((part) => part.role === "answer");
  if (answers.length !== 1) throw new Error(`Needs one answer: ${source}`);
  const word = answers[0].text;
  const prefix = word.slice(0, Math.floor(word.length / 2));
  const formula = parts.flatMap((part) => part.label ?? []).join(" + ");
  return {
    id,
    prompt: parts.map((part) => (part === answers[0] ? `${prefix}____` : part.text)).join(""),
    prefix,
    answer: word.slice(prefix.length),
    hint: drillRules.find(([pattern]) => pattern.test(formula))?.[1] ?? "",
    parts,
  };
}

const wordOf = (prompt: Prompt) => (prompt.prefix + prompt.answer).toLowerCase();

/** A stable order that looks unplanned, so the look-alike isn't always in one place. */
function mixed(prompts: Prompt[], seed: string): Prompt[] {
  const rank = (text: string) => {
    let hash = 2166136261;
    for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    return hash >>> 0;
  };
  return [...prompts].sort((a, b) => rank(seed + a.id) - rank(seed + b.id));
}

/**
 * One group of five sentences built from the blanks a learner missed: a missed
 * word in a new sentence, then the same type of mistake in other words, with a
 * look-alike. Groups alternate between two sets of sentences. The result
 * depends only on its input (`only` keeps it to one type), so GET and POST always agree on the same drill.
 */
export function buildMistakeDrill(
  key: string | undefined,
  missed: Blank[],
  group = 1,
  only?: Focus,
): LearningContent | null {
  const category = categoryForKey[key as WeaknessKey];
  if (!category || !missed.length) return null;
  const bank = (group - 1) % 2;

  const counts = new Map<Focus, number>();
  for (const blank of missed) {
    const focus = focusForGroup(blank, category, bank === 1, only);
    counts.set(focus, (counts.get(focus) ?? 0) + 1);
  }
  const focuses = [...counts].sort((a, b) => b[1] - a[1]).map(([focus]) => focus);

  // Prompts for missed words are identified by blank ID: the word is the answer.
  const reviewable = new Map<string, string>();
  for (const blank of missed) {
    const word = blank.fullWord.toLowerCase();
    if (wordReviews[word] && !reviewable.has(word)) reviewable.set(word, blank.id);
  }
  const all = [...reviewable];
  const start = all.length > MAX_REVIEW_WORDS ? ((group - 1) * MAX_REVIEW_WORDS) % all.length : 0;
  const reviews = [...all.slice(start), ...all.slice(0, start)]
    .slice(0, MAX_REVIEW_WORDS)
    .map(([word, blankId]) => toPrompt(`review-${blankId}`, wordReviews[word][bank]));
  const reviewWords = reviews.map(wordOf);

  const poolFrom = (index: number) =>
    focuses.map((focus) =>
      focusDrills[focus].groups[index]
        .map((source, i) => ({ source, prompt: toPrompt(`focus-${focus}-${index * DRILL_LENGTH + i + 1}`, source) }))
        .filter(({ prompt }) => !reviewWords.includes(wordOf(prompt))),
    );
  const needed = DRILL_LENGTH - reviews.length;
  const lookAlike = poolFrom(bank)[0].find(({ source }) => source.startsWith("~"))?.prompt;
  const chosen: Prompt[] = lookAlike ? [lookAlike] : [];
  for (const pools of [poolFrom(bank), poolFrom(1 - bank)])
    for (let row = 0; row < DRILL_LENGTH && chosen.length < needed; row++)
      for (const pool of pools) {
        const prompt = pool[row]?.prompt;
        if (prompt && chosen.length < needed && !chosen.some(({ id }) => id === prompt.id)) chosen.push(prompt);
      }

  const [first, ...rest] = [...reviews, ...chosen];
  const base = getLearningContent(key);
  return {
    ...base,
    learningTitle: focuses
      .filter((focus) => chosen.some(({ id }) => id.startsWith(`focus-${focus}-`)))
      .map((focus) => focusDrills[focus].label)
      .join(", "),
    prompts: [first, ...mixed(rest, `${missed[0].id}:${group}`)],
  };
}
