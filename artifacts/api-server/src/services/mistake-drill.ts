import type { Blank } from "../data/patternpilot";
import {
  focusDrills,
  wordReviews,
  type DrillSentence,
  type Focus,
} from "../data/drill-sentences";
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
const functionWordFocus: Record<string, Focus> = {
  preposition: "prepositions",
  conjunction: "connectors",
  pronoun: "reference-words",
  determiner: "reference-words",
};

/** The specific skill a missed blank needs, given what kind of mistake it was. */
export function focusFor(blank: Blank, category: MissCategory): Focus {
  const pos = blank.partOfSpeech.trim().toLowerCase();
  if (category === "Spelling") return "spelling";
  if (category === "Grammar ending") {
    if (pos === "noun") return "plural";
    if (blank.suffix === "ing") return "ing";
    const word = blank.fullWord.toLowerCase();
    // Irregular past forms (began, heard) have no -ed but need the same practice.
    const irregularPast =
      pos === "verb" && word !== blank.lemma.toLowerCase() && !word.endsWith("s");
    if (blank.suffix === "ed" || irregularPast) return "past";
    return "agreement";
  }
  if (category === "Word form") {
    if (pos === "adjective") return "adjective-form";
    if (pos === "adverb") return "adverb-form";
    if (pos === "verb") return "verb-form";
    return "noun-form";
  }
  return (
    functionWordFocus[pos] ??
    (category === "Word retrieval" ? "academic-words" : "context-clues")
  );
}

type Prompt = LearningContent["prompts"][number];
export function toPrompt(id: string, [sentence, hint]: DrillSentence): Prompt {
  const word = sentence.match(/\[([A-Za-z]+)\]/)?.[1];
  if (!word) throw new Error(`No answer in drill sentence: ${sentence}`);
  const prefix = word.slice(0, Math.floor(word.length / 2));
  return {
    id,
    prompt: sentence.replace(`[${word}]`, `${prefix}____`),
    prefix,
    answer: word.slice(prefix.length),
    hint,
  };
}

/**
 * Five sentences built from the blanks a learner missed: practice on the exact
 * skill first, then up to two of the missed words in new sentences. The result
 * depends only on its input, so GET and POST always agree on the same drill.
 */
export function buildMistakeDrill(
  key: string | undefined,
  missed: Blank[],
): LearningContent | null {
  const category = categoryForKey[key as WeaknessKey];
  if (!category || !missed.length) return null;
  // Review prompts are identified by blank ID: the word itself is the answer.
  const reviews = new Map<string, string>();
  for (const blank of missed) {
    const word = blank.fullWord.toLowerCase();
    if (reviews.size < MAX_REVIEW_WORDS && wordReviews[word] && !reviews.has(word))
      reviews.set(word, blank.id);
  }
  const words = [...reviews.keys()];
  const focuses = [...new Set(missed.map((blank) => focusFor(blank, category)))];
  const pools = focuses.map((focus) =>
    focusDrills[focus].sentences
      .map((sentence, index) => toPrompt(`focus-${focus}-${index + 1}`, sentence))
      .filter((prompt) => !words.includes(prompt.prefix + prompt.answer)),
  );
  const prompts: Prompt[] = [];
  for (let row = 0; prompts.length < DRILL_LENGTH - words.length; row++) {
    const next = pools.flatMap((pool) => pool.slice(row, row + 1));
    if (!next.length) break;
    prompts.push(...next.slice(0, DRILL_LENGTH - words.length - prompts.length));
  }
  const base = getLearningContent(key);
  const practised = focuses.slice(0, DRILL_LENGTH - words.length);
  return {
    ...base,
    learningTitle: practised.map((focus) => focusDrills[focus].label).join(", "),
    prompts: [
      ...prompts,
      ...[...reviews].map(([word, blankId]) => toPrompt(`review-${blankId}`, wordReviews[word])),
    ],
  };
}
