export const FREE_PASSAGE_LIMIT = 2;
export const MONTHLY_PRICE_USD = 5;
export const SEEDED_PASSAGE_ORDER = [
  "set-tidal-flats",
  "set-stuck-songs",
  "set-salt",
  "set-mosaics",
  "set-hermit-crabs",
  "set-geysers",
  "set-smell",
  "set-thought-experiments",
  "set-plastic",
  "set-libraries",
  "set-rope-bridges",
  "set-quilts",
  "set-owls",
  "set-fog",
  "set-balance",
  "set-fairness",
  "set-headphones",
  "set-markets",
  "set-runners",
  "set-choirs",
  "set-beavers",
  "set-dunes",
  "set-habits",
  "set-definitions",
  "set-containers",
  "set-insurance",
  "set-lichens",
  "set-arches",
  "set-self-service",
  "set-cave-stone",
  "set-infant-sounds",
  "set-keeping-food",
];

/** Practice menu groups. Every learner-facing passage belongs to exactly one. */
export const PASSAGE_GROUPS: { name: string; ids: string[] }[] = [
  { name: "History", ids: ["set-salt", "set-rope-bridges", "set-runners"] },
  { name: "Art and music", ids: ["set-mosaics", "set-quilts", "set-choirs"] },
  {
    name: "Biology",
    ids: ["set-hermit-crabs", "set-owls", "set-beavers", "set-lichens"],
  },
  {
    name: "Earth and climate",
    ids: ["set-tidal-flats", "set-geysers", "set-fog", "set-dunes", "set-cave-stone"],
  },
  {
    name: "Body and mind",
    ids: ["set-stuck-songs", "set-smell", "set-balance", "set-habits", "set-infant-sounds"],
  },
  {
    name: "Philosophy",
    ids: ["set-thought-experiments", "set-fairness", "set-definitions"],
  },
  {
    name: "Technology",
    ids: ["set-plastic", "set-headphones", "set-containers", "set-arches", "set-keeping-food"],
  },
  {
    name: "Society",
    ids: ["set-libraries", "set-markets", "set-insurance", "set-self-service"],
  },
];
export const passageGroup = (id: string) =>
  PASSAGE_GROUPS.find((group) => group.ids.includes(id))?.name;
