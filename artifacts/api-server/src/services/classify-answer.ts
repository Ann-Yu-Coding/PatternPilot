import words from "../data/english/words.json";
import type { Blank } from "../data/patternpilot";

export type MissCategory =
  | "Grammar ending"
  | "Word form"
  | "Spelling"
  | "Word retrieval"
  | "Context / meaning";
const dictionary = new Set([...words, "a", "i"]);
export const isEnglishWord = (word: string) =>
  dictionary.has(word.toLowerCase());
const normalize = (value: string) => value.trim().toLowerCase();
type Pos = "noun" | "verb" | "adjective" | "adverb";

// Small, explicit POS families complement the spelling-only dictionary. Entries are
// base forms; inflections are generated below. A word may have more than one role.
const families: Array<Partial<Record<Pos, string>>> = [
  {
    verb: "depend",
    adjective: "independent dependent",
    noun: "independence dependence",
    adverb: "independently dependently",
  },
  { verb: "exchange", noun: "exchange", adjective: "exchangeable" },
  {
    verb: "support",
    noun: "support supporter",
    adjective: "supportive",
    adverb: "supportively",
  },
  { noun: "resilience", adjective: "resilient", adverb: "resiliently" },
  { verb: "recover", noun: "recovery", adjective: "recoverable" },
  { verb: "study", noun: "study" },
  { verb: "grow", noun: "growth" },
  { verb: "survive", noun: "survival survivor" },
  { verb: "record", noun: "record recording" },
  { verb: "recall", noun: "recall recollection" },
  {
    verb: "generalize",
    adjective: "general",
    noun: "generality",
    adverb: "generally",
  },
  { adjective: "flexible", noun: "flexibility", adverb: "flexibly" },
  { adjective: "vulnerable", noun: "vulnerability", adverb: "vulnerably" },
  { verb: "consolidate", noun: "consolidation" },
  {
    verb: "disrupt",
    noun: "disruption",
    adjective: "disruptive",
    adverb: "disruptively",
  },
  { noun: "evidence", adjective: "evident", adverb: "evidently" },
  {
    verb: "organize",
    noun: "organization organizer",
    adjective: "organizational",
  },
  { noun: "hierarchy", adjective: "hierarchical", adverb: "hierarchically" },
  { verb: "relate", noun: "relation relationship", adjective: "relational" },
  {
    verb: "care",
    noun: "care",
    adjective: "careful careless",
    adverb: "carefully carelessly",
  },
  {
    verb: "increase",
    noun: "increase",
    adjective: "increasing",
    adverb: "increasingly",
  },
  { verb: "excavate", noun: "excavation excavator" },
  {
    verb: "interpret",
    noun: "interpretation interpreter",
    adjective: "interpretive",
  },
  {
    verb: "suggest",
    noun: "suggestion",
    adjective: "suggestive",
    adverb: "suggestively",
  },
  { adjective: "large", adverb: "largely", noun: "largeness" },
  { adjective: "regular", adverb: "regularly", noun: "regularity" },
  { noun: "community", adjective: "communal", adverb: "communally" },
  { adjective: "common", adverb: "commonly" },
  { adjective: "usual", adverb: "usually" },
  { adjective: "simple", adverb: "simply", noun: "simplicity", verb: "simplify" },
  { adjective: "recent", adverb: "recently" },
  { verb: "repeat", noun: "repetition", adjective: "repetitive" },
  { noun: "memory", verb: "memorize", adjective: "memorable" },
  { verb: "contain", noun: "container containment" },
  { verb: "open", noun: "opening", adjective: "open", adverb: "openly" },
  { verb: "mark", noun: "marking marker" },
  { adjective: "frequent", noun: "frequency", adverb: "frequently" },
  { adjective: "actual", adverb: "actually", noun: "actuality" },
  { noun: "partnership partner" },
  { verb: "differ", adjective: "different", noun: "difference", adverb: "differently" },
  { verb: "provide", noun: "provider provision" },
  { noun: "structure", verb: "structure", adjective: "structural", adverb: "structurally" },
  { verb: "use", noun: "use user", adjective: "useful useless" },
  { adjective: "curved", noun: "curve curvature", verb: "curve" },
  {
    verb: "direct",
    adjective: "direct",
    noun: "direction director",
    adverb: "directly",
  },
  { adjective: "traditional", noun: "tradition", adverb: "traditionally" },
  { adjective: "temporary", adverb: "temporarily" },
  { verb: "begin", noun: "beginning beginner" },
  { verb: "shop", noun: "shopper shop" },
  { verb: "choose", noun: "choice" },
  { verb: "reduce", noun: "reduction" },
  { verb: "encourage", noun: "encouragement" },
  { verb: "form", noun: "formation", adjective: "formative" },
  { adjective: "slow", adverb: "slowly", noun: "slowness" },
  { noun: "infant infancy", adjective: "infantile" },
  { verb: "distinguish", noun: "distinction", adjective: "distinguishable" },
  { verb: "hear", noun: "hearing" },
  { noun: "ability", adjective: "able", adverb: "ably" },
  { verb: "narrow", adjective: "narrow", adverb: "narrowly" },
  { verb: "dry", adjective: "dry", noun: "dryness" },
  { verb: "remove", noun: "removal", adjective: "removable" },
  { noun: "moisture", adjective: "moist", verb: "moisten" },
  { verb: "transmit", noun: "transmission transmitter" },
  { verb: "vary", adjective: "various", noun: "variety", adverb: "variously" },
  { adjective: "deep", noun: "depth", adverb: "deeply", verb: "deepen" },
  { adjective: "weak", noun: "weakness", adverb: "weakly", verb: "weaken" },
  { adjective: "distant", noun: "distance", adverb: "distantly" },
  { adjective: "bright", noun: "brightness", adverb: "brightly", verb: "brighten" },
  { verb: "allow", noun: "allowance" },
  { noun: "person", adjective: "personal", adverb: "personally" },
  { noun: "clothing cloth", verb: "clothe" },
  { verb: "represent", noun: "representation representative" },
  { verb: "perform", noun: "performance performer" },
  { verb: "create", noun: "creation creator", adjective: "creative", adverb: "creatively" },
  { noun: "emotion", adjective: "emotional", adverb: "emotionally" },
  { verb: "listen", noun: "listener" },
  { verb: "survive", noun: "survival survivor" },
  { adjective: "sensitive", noun: "sensitivity sense", adverb: "sensitively" },
  { noun: "energy", adjective: "energetic", adverb: "energetically" },
  { verb: "process", noun: "processing processor" },
  { verb: "inform", noun: "information", adjective: "informative" },
  { verb: "adjust", noun: "adjustment", adjective: "adjustable" },
  { adjective: "active", noun: "activity", adverb: "actively" },
  { verb: "involve", noun: "involvement" },
  { verb: "reason", noun: "reasoning reason", adjective: "reasonable", adverb: "reasonably" },
  { verb: "observe", noun: "observation observer", adjective: "observable" },
  { verb: "develop", noun: "development developer" },
  { verb: "argue", noun: "argument" },
  { verb: "identify", noun: "identity identification" },
  { verb: "consider", noun: "consideration", adjective: "considerable" },
  { adjective: "careful", noun: "care", adverb: "carefully" },
  { verb: "think", noun: "thinking thinker" },
  { adjective: "real", noun: "reality", adverb: "really" },
  { verb: "define", noun: "definition", adjective: "definite", adverb: "definitely" },
  { adjective: "separate", noun: "separation", adverb: "separately" },
  { adjective: "available", noun: "availability" },
  { noun: "technology", adjective: "technological", adverb: "technologically" },
  { verb: "limit", noun: "limitation limit", adjective: "limited" },
  { verb: "produce", noun: "production product producer", adjective: "productive" },
  { adjective: "eventual", adverb: "eventually", noun: "event" },
  { adjective: "literate", noun: "literacy" },
  { noun: "individual individuality", adverb: "individually" },
  { noun: "society", adjective: "social", adverb: "socially" },
  { adjective: "local", noun: "locality", adverb: "locally" },
  { verb: "pay", noun: "payment" },
  { verb: "protect", noun: "protection", adjective: "protective" },
  { verb: "lose", noun: "loss" },
  { adjective: "rounded", noun: "roundness" },
];

// Irregular verbs used in the passages; regular endings are generated below.
const irregularForms: Record<string, string[]> = {
  have: ["has", "had"],
  begin: ["began", "begun"],
  hear: ["heard"],
  lay: ["laid"],
  fall: ["fell", "fallen"],
  leave: ["left"],
  send: ["sent"],
  become: ["became"],
  make: ["made"],
  meet: ["met"],
  pay: ["paid"],
  take: ["took", "taken"],
  find: ["found"],
  be: ["am", "is", "are", "was", "were", "been", "being"],
  choose: ["chose", "chosen"],
};

function inflections(base: string, pos: string): Set<string> {
  const forms = new Set([base]);
  if (pos === "noun" || pos === "verb") {
    forms.add(
      /[^aeiou]y$/.test(base)
        ? base.slice(0, -1) + "ies"
        : /(?:s|x|z|ch|sh)$/.test(base)
          ? base + "es"
          : base + "s",
    );
  }
  if (pos === "verb") for (const form of irregularForms[base] ?? []) forms.add(form);
  if (pos === "verb") {
    // Retaining the base and attaching a known verbal ending still signals an
    // inflection choice (studyed), before spelling is considered.
    for (const ending of ["s", "es", "ed", "ing"]) forms.add(base + ending);
    forms.add(
      /[^aeiou]y$/.test(base)
        ? base.slice(0, -1) + "ied"
        : base.endsWith("e")
          ? base + "d"
          : base + "ed",
    );
    forms.add(
      base.endsWith("ie")
        ? base.slice(0, -2) + "ying"
        : /[^e]e$/.test(base)
          ? base.slice(0, -1) + "ing"
          : base + "ing",
    );
    // Doubled-consonant variants are accepted only when present in the dictionary.
    for (const ending of ["ed", "ing"]) {
      const doubled = base + base.slice(-1) + ending;
      if (isEnglishWord(doubled)) forms.add(doubled);
    }
  }
  if (pos === "adjective") {
    for (const ending of ["er", "est"]) {
      const form = /[^aeiou]y$/.test(base)
        ? base.slice(0, -1) + "i" + ending
        : base.endsWith("e")
          ? base + ending.slice(1)
          : base + ending;
      if (isEnglishWord(form)) forms.add(form);
      const doubled = base + base.slice(-1) + ending;
      if (isEnglishWord(doubled)) forms.add(doubled);
    }
  }
  return forms;
}
const lexicalFamilies = families.map((family) =>
  Object.entries(family).flatMap(([pos, entries]) =>
    entries!
      .split(" ")
      .map((base) => ({ base, pos, forms: inflections(base, pos) })),
  ),
);
const endings: Array<[string, Pos[]]> = [
  ["ization", ["noun"]],
  ["ation", ["noun"]],
  ["tion", ["noun"]],
  ["sion", ["noun"]],
  ["ment", ["noun"]],
  ["ness", ["noun"]],
  ["ity", ["noun"]],
  ["ence", ["noun"]],
  ["ance", ["noun"]],
  ["ship", ["noun"]],
  ["al", ["noun", "adjective"]],
  ["er", ["noun", "adjective"]],
  ["or", ["noun"]],
  ["ful", ["adjective"]],
  ["less", ["adjective"]],
  ["able", ["adjective"]],
  ["ible", ["adjective"]],
  ["ive", ["adjective"]],
  ["ous", ["adjective"]],
  ["ent", ["adjective"]],
  ["ant", ["adjective"]],
  ["ly", ["adverb"]],
  ["ize", ["verb"]],
  ["ing", ["verb", "noun"]],
  ["ed", ["verb"]],
  ["es", ["verb", "noun"]],
  ["s", ["verb", "noun"]],
];
function guessedRoles(word: string): Pos[] {
  return endings.find(([ending]) => word.endsWith(ending))?.[1] || [];
}
function stems(word: string): string[] {
  return [
    word,
    ...(word.endsWith("e") ? [word.slice(0, -1)] : []),
    ...(word.endsWith("y") ? [word.slice(0, -1) + "i"] : []),
  ].filter((s) => s.length >= 3);
}

/** Standard Levenshtein distance (a transposition counts as two edits). */
export function editDistance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++)
      row[j] = Math.min(
        row[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + Number(a[i - 1] !== b[j - 1]),
      );
    previous = row;
  }
  return previous[b.length];
}

/** The same letters with two neighbours swapped (ctyl for ctly). */
function isSwap(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const i = [...a].findIndex((char, index) => char !== b[index]);
  return i >= 0 && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}

/** submitted is the missing suffix, never a second copy of the full word. */
export function classifyAnswer(
  blank: Blank,
  submitted: string,
): MissCategory | null {
  const suffix = normalize(submitted);
  const correct = normalize(blank.fullWord);
  const candidate = normalize(blank.prefix) + suffix;
  if (candidate === correct) return null;
  if (!suffix) return "Word retrieval";

  const pos = normalize(blank.partOfSpeech);
  const family = lexicalFamilies.find((entries) =>
    entries.some((e) => e.pos === pos && e.forms.has(correct)),
  );
  const sameRole =
    family?.filter((e) => e.pos === pos && e.forms.has(correct)) || [];
  // Do not confuse a derivational source lemma (consolidate → consolidation)
  // with the inflection base of the actual answer word (consolidation).
  const bases = sameRole.length
    ? sameRole.map((e) => e.base)
    : [
        correct,
        ...(inflections(normalize(blank.lemma), pos).has(correct)
          ? [normalize(blank.lemma)]
          : []),
      ];
  if (bases.some((base) => inflections(base, pos).has(candidate)))
    return "Grammar ending";

  const roles =
    family?.filter((e) => e.forms.has(candidate)).map((e) => e.pos) || [];
  if (roles.length && !roles.includes(pos)) return "Word form";
  const real = isEnglishWord(candidate);
  const familyWords = normalize(blank.wordFamily).split(/\s+/);
  if (
    !family &&
    familyWords.includes(candidate) &&
    guessedRoles(candidate).length > 0 &&
    !guessedRoles(candidate).some((role) => role === pos)
  )
    return "Word form";

  // Ending-aware matching requires an exact known stem, not a shared prefix or
  // edit distance. Thus resilence is a spelling slip, not a guessed word form.
  if (!real) {
    const roots = new Set(
      [
        blank.root,
        blank.lemma,
        ...bases,
        ...(family?.map((e) => e.base) || []),
      ].flatMap((word) => stems(normalize(word))),
    );
    const suffixParts = normalize(blank.suffix).split("+");
    const ending = suffixParts.join("");
    if (ending && correct.endsWith(ending))
      for (const stem of stems(correct.slice(0, -ending.length)))
        roots.add(stem);
    if (
      [...roots].some((stem) =>
        endings.some(
          ([ending, endingRoles]) =>
            candidate === stem + ending &&
            !endingRoles.some((role) => role === pos),
        ),
      )
    )
      return "Word form";
  }
  const missing = normalize(blank.answer);
  const spellingLimit = missing.length <= 4 ? 1 : 2;
  // Showing the right -ly ending means the form was understood (usuualy).
  const rightAdverbEnding =
    pos === "adverb" && missing.length > 2 && missing.endsWith("ly") && suffix.endsWith("ly");
  if (
    !real &&
    ((Math.abs(suffix.length - missing.length) <= spellingLimit &&
      editDistance(suffix, missing) <= spellingLimit) ||
      isSwap(suffix, missing) ||
      (rightAdverbEnding && editDistance(suffix, missing) <= 2))
  )
    return "Spelling";
  if (real) return "Context / meaning";
  return "Word retrieval";
}
