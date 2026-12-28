/**
 * Learners see five groups, with the specific type of mistake inside each.
 * Type keys come from the API; labels match the drills (checked by a test).
 */
export const MISTAKE_GROUPS: { name: string; types: Record<string, string> }[] = [
  {
    name: "Word form",
    types: {
      "adverb-form": "Adverbs in -ly",
      "adjective-form": "Adjectives",
      "le-ly": "Words ending in -le or -ly",
      "verb-form": "Verb or noun",
      "noun-form": "Nouns",
    },
  },
  {
    name: "Grammar endings",
    types: {
      plural: "One or more than one",
      agreement: "Matching the verb to its subject",
      past: "Past forms with -ed",
      "past-irregular": "Past forms without -ed",
      ing: "-ing forms",
    },
  },
  {
    name: "Small words",
    types: {
      "of-on-or": "“of”, “on” or “or”",
      "and-as-at": "“and”, “as”, “at” or “any”",
      "th-words": "Small words with th-",
      prepositions: "Prepositions",
      connectors: "Linking words",
      "reference-words": "Words that point to a noun",
    },
  },
  {
    name: "Spelling",
    types: {
      "spell-ly": "Spelling -ly endings",
      "spell-y-i": "Spelling when y changes to i",
      "spell-double": "Spelling double letters",
      "spell-e": "Spelling words that end in -e",
      "spell-vowels": "Tricky spellings",
    },
  },
  {
    name: "Vocabulary",
    types: {
      "academic-words": "Common academic words",
      "context-clues": "Clues in the sentence",
    },
  },
];

/** Practice saved before the specific types existed uses these names. */
const legacyGroups: Record<string, string> = {
  "Word form": "Word form",
  "Grammar ending": "Grammar endings",
  Spelling: "Spelling",
  "Word retrieval": "Vocabulary",
  "Context / meaning": "Vocabulary",
};

export const isMistakeType = (type: string | null | undefined): type is string =>
  !!type && MISTAKE_GROUPS.some((group) => Object.hasOwn(group.types, type));

export const groupOf = (type: string) =>
  MISTAKE_GROUPS.find((group) => Object.hasOwn(group.types, type))?.name ??
  legacyGroups[type] ??
  "Vocabulary";

/** The type's name, or its group when only the old category is known. */
export const typeLabel = (type: string) =>
  MISTAKE_GROUPS.find((group) => Object.hasOwn(group.types, type))?.types[type] ??
  groupOf(type);

/** The group to show beside a type's name; empty when the name says it already. */
export const groupBeside = (type: string) =>
  typeLabel(type).startsWith(groupOf(type)) ? "" : `${groupOf(type)} · `;

const smallWords: Record<string, string> = {
  "of-on-or": "of on or",
  "and-as-at": "and as at any are",
  "th-words": "the that them they this their than these those",
  prepositions: "in into to for from with by over under despite during between through",
  connectors: "when while but because although if so",
};

/**
 * The specific type for a mistake saved with only its old category, judged
 * from the word. When the word doesn't settle it, the old category stays.
 */
export function typeFromCategory(category: string, fullWord: string): string {
  const word = fullWord.toLowerCase();
  if (category === "Spelling") {
    if (word.endsWith("ly")) return "spell-ly";
    if (/i(es|ed|er|est)$/.test(word)) return "spell-y-i";
    if (/(ing|ed)$/.test(word)) return category;
    return /([bcdfgmnprt])\1/.test(word) ? "spell-double" : "spell-vowels";
  }
  if (category === "Word form") {
    if (word.endsWith("ly")) return "adverb-form";
    if (word.endsWith("le")) return "le-ly";
    return /(tion|ment|ness|ity)$/.test(word) ? "noun-form" : category;
  }
  if (category === "Grammar ending") {
    if (word.endsWith("ing")) return "ing";
    return word.endsWith("ed") ? "past" : category;
  }
  if (category !== "Word retrieval" && category !== "Context / meaning")
    return category;
  const small = Object.keys(smallWords).find((type) =>
    smallWords[type].split(" ").includes(word),
  );
  if (small) return small;
  if (category === "Context / meaning") return "context-clues";
  if (word.endsWith("ly")) return "adverb-form";
  if (word.endsWith("ing")) return "ing";
  return word.endsWith("ed") ? "past" : "academic-words";
}

type CheckedItem = {
  fullWord: string;
  mistakeType?: string | null;
  missCategory?: string | null;
};
/** What kind of mistake a checked answer was; null when it was correct. */
export function mistakeTypeOf(item: CheckedItem): string | null {
  if (!item.missCategory) return null;
  return item.mistakeType ?? typeFromCategory(item.missCategory, item.fullWord);
}
