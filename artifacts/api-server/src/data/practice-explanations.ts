import type { Blank } from "./patternpilot";

// Editorial feedback stays server-side and is returned only after submission.
const explanations: Record<string, { word: string; why: string }> = {
  "set-ecology__b1": {
    word: "independent",
    why: "“Independent trees” describes trees as separate individuals.",
  },
  "set-ecology__b2": {
    word: "exchange",
    why: "“Allow trees to exchange”: after “to”, the verb stays plain.",
  },
  "set-ecology__b3": {
    word: "support",
    why: "“Can support” takes the plain verb.",
  },
  "set-ecology__b4": {
    word: "resilience",
    why: "“Increases the” needs a noun here: resilience.",
  },
  "set-ecology__b5": {
    word: "recover",
    why: "“Recover after drought” means return to a healthy state.",
  },
  "set-ecology__b6": {
    word: "studying",
    why: "“Are now studying” describes an action in progress.",
  },
  "set-ecology__b7": {
    word: "growth",
    why: "“The growth” names the process of growing, so it needs a noun.",
  },
  "set-ecology__b8": {
    word: "survival",
    why: "“Growth and survival” pairs two nouns.",
  },
  "set-memory__b1": {
    word: "record",
    why: "“A fixed record” means an account of what happened.",
  },
  "set-memory__b2": {
    word: "recall",
    why: "“Each act of recall” means each time a memory is brought back.",
  },
  "set-memory__b3": {
    word: "general",
    why: "“General knowledge” is what people already know beyond one specific event.",
  },
  "set-memory__b4": {
    word: "flexible",
    why: "“Makes memories more flexible” describes memories that can change.",
  },
  "set-memory__b5": {
    word: "vulnerable",
    why: "“Vulnerable to suggestion” means easily influenced by what others say.",
  },
  "set-memory__b6": {
    word: "supports",
    why: "“Sleep supports”: sleep is singular, so the verb ends in -s.",
  },
  "set-memory__b7": {
    word: "consolidation",
    why: "“The consolidation of new information” names the process of making memories more stable.",
  },
  "set-memory__b8": {
    word: "disrupt",
    why: "“Stress can disrupt it” means stress can interrupt that process; “can” takes the plain verb.",
  },
  "set-archaeology__b1": {
    word: "evidence",
    why: "“Kinds of evidence” refers to the clues archaeologists use.",
  },
  "set-archaeology__b2": {
    word: "organized",
    why: "“Cities were organized” describes how people arranged the cities.",
  },
  "set-archaeology__b3": {
    word: "hierarchies",
    why: "“Social hierarchies” means levels of status; the plural of hierarchy ends in -ies.",
  },
  "set-archaeology__b4": {
    word: "relationships",
    why: "“Trade relationships” names connections between trading communities.",
  },
  "set-archaeology__b5": {
    word: "careful",
    why: "“Careful inferences” describes conclusions made with care.",
  },
  "set-archaeology__b6": {
    word: "increasingly",
    why: "“Increasingly useful” means becoming more useful over time.",
  },
  "set-archaeology__b7": {
    word: "excavating",
    why: "“Without excavating” needs the -ing form after “without”.",
  },
  "set-archaeology__b8": {
    word: "interpretation",
    why: "“Study and interpretation” pairs two nouns: examining evidence and explaining it.",
  },
  "set-tidal-flats__b1": {
    word: "regular",
    why: "“These regular movements” describes the tide coming and going on a steady schedule.",
  },
  "set-tidal-flats__b2": {
    word: "of",
    why: "“Movements of water”: “of” links the movement to the thing that moves.",
  },
  "set-tidal-flats__b3": {
    word: "carry",
    why: "“Movements … carry”: the subject is plural, so the verb stays plain.",
  },
  "set-tidal-flats__b4": {
    word: "into",
    why: "“Carry nutrients into shallow bays” shows movement from outside to inside.",
  },
  "set-tidal-flats__b5": {
    word: "bays",
    why: "“Shallow bays”: there is no “a” before it, so it means bays in general and takes -s.",
  },
  "set-tidal-flats__b6": {
    word: "support",
    why: "“Movements … carry … and support”: both verbs share one plural subject, so both stay plain.",
  },
  "set-tidal-flats__b7": {
    word: "community",
    why: "“A rich community of small animals” means a group living in the same place.",
  },
  "set-tidal-flats__b8": {
    word: "small",
    why: "“Small animals” tells you the size of the animals living in the mud.",
  },
  "set-tidal-flats__b9": {
    word: "When",
    why: "“When the water retreats, birds arrive”: one event sets the time for the other.",
  },
  "set-tidal-flats__b10": {
    word: "water",
    why: "“The water retreats” refers back to the “movements of water” in the sentence before.",
  },
  "set-stuck-songs__b1": {
    word: "common",
    why: "“This common experience” points back to something “many people” have had.",
  },
  "set-stuck-songs__b2": {
    word: "usually",
    why: "“Usually involves” tells you how often, so the verb needs an adverb in -ly.",
  },
  "set-stuck-songs__b3": {
    word: "simple",
    why: "“A simple melody” describes the noun “melody”, so it needs an adjective.",
  },
  "set-stuck-songs__b4": {
    word: "that",
    why: "“A melody that listeners have heard”: “that” connects the melody to what we learn about it.",
  },
  "set-stuck-songs__b5": {
    word: "have",
    why: "“Listeners have heard”: “listeners” is plural, so it takes “have”.",
  },
  "set-stuck-songs__b6": {
    word: "recently",
    why: "“Have heard recently” tells you when, so it needs an adverb in -ly.",
  },
  "set-stuck-songs__b7": {
    word: "suggest",
    why: "“Researchers suggest”: the subject is plural, so the verb has no -s.",
  },
  "set-stuck-songs__b8": {
    word: "repeated",
    why: "“Repeated exposure” means exposure that happens again and again.",
  },
  "set-stuck-songs__b9": {
    word: "and",
    why: "“Repeated exposure and emotional memories”: “both” later in the sentence tells you two things are joined.",
  },
  "set-stuck-songs__b10": {
    word: "memories",
    why: "“Emotional memories”: with no “a” or “an” before it, the plural fits; memory becomes memories.",
  },
  "set-water-clocks__b1": {
    word: "containers",
    why: "“Simple containers”: with no “a” before “simple”, the noun is plural and takes -s.",
  },
  "set-water-clocks__b2": {
    word: "liquid",
    why: "“Released liquid gradually” names what slowly flowed out: the water in the first sentence.",
  },
  "set-water-clocks__b3": {
    word: "through",
    why: "“Through a narrow opening” shows the liquid passing from one side to the other.",
  },
  "set-water-clocks__b4": {
    word: "opening",
    why: "“A narrow opening” needs a noun after the adjective “narrow”: a small hole.",
  },
  "set-water-clocks__b5": {
    word: "carefully",
    why: "“Carefully placed” tells you how the marks were placed, so it needs an adverb in -ly.",
  },
  "set-water-clocks__b6": {
    word: "markings",
    why: "“Placed markings showed” needs a plural noun: the lines people read on the container.",
  },
  "set-water-clocks__b7": {
    word: "the",
    why: "“The passing hours” points to the particular hours being measured.",
  },
  "set-water-clocks__b8": {
    word: "hours",
    why: "“The passing hours” is what the markings counted; several hours pass, so it takes -s.",
  },
  "set-water-clocks__b9": {
    word: "frequently",
    why: "“Officials frequently used them” tells you how often, so it needs an adverb in -ly.",
  },
  "set-water-clocks__b10": {
    word: "them",
    why: "“Used them”: “them” stands for the containers in the sentence before.",
  },
};

export function explainPracticeBlank(blank: Blank): string {
  const entry = explanations[blank.id];
  return entry?.word === blank.fullWord
    ? entry.why
    : `The complete word is ${blank.fullWord}.`;
}
