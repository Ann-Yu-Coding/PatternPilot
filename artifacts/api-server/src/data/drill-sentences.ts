/**
 * Follow-up drill sentences.
 *   [answer|label]  the blank; learners see the first half of the word
 *   {clue|label}    the words that decide it; the label is optional
 *   ~ at the start  a look-alike, where the other form is correct
 * Labels appear under the words only after the learner answers.
 * Every blank needs exactly one possible answer.
 */
export type Focus =
  | "adverb-form"
  | "adjective-form"
  | "le-ly"
  | "verb-form"
  | "noun-form"
  | "plural"
  | "agreement"
  | "past"
  | "past-irregular"
  | "ing"
  | "of-on-or"
  | "and-as-at"
  | "th-words"
  | "prepositions"
  | "connectors"
  | "reference-words"
  | "context-clues"
  | "academic-words"
  | "spell-ly"
  | "spell-y-i"
  | "spell-double"
  | "spell-e"
  | "spell-vowels";

type Five = [string, string, string, string, string];

/** Two groups of five for each type of mistake. */
export const focusDrills: Record<Focus, { label: string; groups: [Five, Five] }> = {
  "adverb-form": {
    label: "adverbs in -ly",
    groups: [
      [
        "The river {flows|verb} [directly|adverb] into the sea.",
        "The two methods are [equally|adverb] {effective|adjective}.",
        "The bridge {was|be verb} [probably|adverb] {built|past participle} by local workers.",
        "~{A|article} [direct|adjective] {path|noun} led to the village.",
        "The temperature {fell|verb} [gradually|adverb] during the night.",
      ],
      [
        "Prices {rose|verb} [considerably|adverb] after the war.",
        "~It was {a|article} [careful|adjective] {study|noun} of the region.",
        "The ship {was|be verb} [completely|adverb] {destroyed|past participle}.",
        "The old road {is|be verb} [rarely|adverb] {used|past participle} today.",
        "Trucks now {carry|verb} goods [directly|adverb] to the shops.",
      ],
    ],
  },
  "adjective-form": {
    label: "adjectives",
    groups: [
      [
        "The artist used [natural|adjective] {colors|noun} made from plants.",
        "{The|article} [regular|adjective] {pattern|noun} of the waves surprised the team.",
        "The desert {is|be verb} [dangerous|adjective] for young animals.",
        "~The two methods are [equally|adverb] {effective|adjective}.",
        "{The|article} [direct|adjective] {route|noun} crosses the mountains.",
      ],
      [
        "The city has {a|article} [famous|adjective] {market|noun} in the center.",
        "The new design {was|be verb} [successful|adjective] in many countries.",
        "~The population {grew|verb} [rapidly|adverb] after the war.",
        "Copper {is|be verb} [useful|adjective] because it bends easily.",
        "{The|article} [narrow|adjective] {path|noun} was difficult to follow.",
      ],
    ],
  },
  "le-ly": {
    label: "words ending in -le or -ly",
    groups: [
      [
        "The tool has {a|article} [simple|adjective] {design|noun}.",
        "It {is|be verb} [possible|adjective] to see the island from the shore.",
        "The damage {was|be verb} [visible|adjective] from the road.",
        "~The bridge {was|be verb} [probably|adverb] {built|past participle} by local workers.",
        "{The|article} [gentle|adjective] {slope|noun} made the path easy to climb.",
      ],
      [
        "The ladder {was|be verb} not [stable|adjective] enough to climb.",
        "The village has {a|article} [reliable|adjective] {source|noun} of water.",
        "~Prices {rose|verb} [considerably|adverb] after the war.",
        "Sandy soil {is|be verb} [suitable|adjective] for growing carrots.",
        "The instructions were {short|adjective} {and|and} [simple|adjective].",
      ],
    ],
  },
  "verb-form": {
    label: "verb or noun",
    groups: [
      [
        "Visitors {can|modal verb} [choose|base verb] between two paths.",
        "{Doctors|subject} [advise|verb] {patients|object} to rest after the treatment.",
        "Small animals {can|modal verb} [lose|base verb] heat quickly.",
        "~{The|article} [choice|noun] {of|of} material affects the price.",
        "The early experiments {did not|helping verb} [succeed|base verb].",
      ],
      [
        "The results helped {to|to} [prove|base verb] that the theory was right.",
        "{Experts|subject} [advise|verb] {farmers|object} to save water.",
        "~{The|article} [loss|noun] {of|of} trees made the soil dry.",
        "Without a leader, the group {may|modal verb} [lose|base verb] its way.",
        "Many {families|subject} [choose|verb] a smaller {house|object}.",
      ],
    ],
  },
  "noun-form": {
    label: "nouns",
    groups: [
      [
        "{The|article} [discovery|noun] {of|of} the tomb surprised historians.",
        "{The|article} [development|noun] {of|of} the railway changed the region.",
        "There is {little|adjective} [difference|noun] between the two methods.",
        "~Strong winds {can|modal verb} [strengthen|base verb] the waves.",
        "{The|article} [movement|noun] {of|of} the ice was very slow.",
      ],
      [
        "{The|article} [growth|noun] {of|of} the city was fast.",
        "{The|article} [importance|noun] {of|of} clean water is clear.",
        "~The children {did not|helping verb} [believe|base verb] the story.",
        "{The|article} [arrival|noun] {of|of} the train changed the town.",
        "The old bridge lacked {enough|enough} [strength|noun] to hold a truck.",
      ],
    ],
  },
  "plural": {
    label: "one or more than one",
    groups: [
      [
        "Shorter routes reduced {transport|no a or the} [costs|plural noun].",
        "The researchers compared {several|more than one} [samples|plural noun] from the same river.",
        "{Both|more than one} [methods|plural noun] produce the same result.",
        "~{Each|one at a time} [sample|singular noun] was stored in a glass jar.",
        "{One of the|one of many} oldest [bridges|plural noun] in the region is made of stone.",
      ],
      [
        "{These|more than one} [changes|plural noun] happened over thousands of years.",
        "{A few|more than one} [islands|plural noun] remained above the water.",
        "{Several|more than one} [farmers|plural noun] lost their land.",
        "~{Every|one at a time} [island|singular noun] has its own kind of bird.",
        "{Transport and building|two kinds} [costs|plural noun] rose quickly.",
      ],
    ],
  },
  "agreement": {
    label: "matching the verb to its subject",
    groups: [
      [
        "{The number|singular subject} of visitors [rises|verb with -s] every summer.",
        "{Small birds|plural subject} often [avoid|verb without -s] open fields.",
        "{Each layer|singular subject} of rock [contains|verb with -s] different fossils.",
        "{The surface|singular subject} of the lake [freezes|verb with -s] every winter.",
        "~{Older trees|plural subject} often [produce|verb without -s] fewer seeds.",
      ],
      [
        "{The city|singular subject} [attracts|verb with -s] many visitors every year.",
        "~{The leaves|plural subject} of this plant [contain|verb without -s] a natural oil.",
        "{A female bird|singular subject} [protects|verb with -s] her eggs from the cold.",
        "{The growth|singular subject} of cities [affects|verb with -s] the climate.",
        "{This plant|singular subject} [survives|verb with -s] without much rain.",
      ],
    ],
  },
  "past": {
    label: "past forms with -ed",
    groups: [
      [
        "The old road {was|be verb} [replaced|past participle] by a railway.",
        "Farmers {have|have verb} [developed|past participle] new ways to save water.",
        "The settlers [arrived|past tense] {in the spring of 1820|past time}.",
        "~The guides {can|modal verb} [describe|base verb] the history of the castle.",
        "The results {were|be verb} [published|past participle] last year.",
      ],
      [
        "The bridge {was|be verb} [completed|past participle] after ten years of work.",
        "{In 1850|past time}, the company [invented|past tense] a new machine.",
        "The town {was|be verb} [destroyed|past participle] by a fire.",
        "~{Today|present time}, the factory still [produces|present tense] glass.",
        "Scientists {have|have verb} [discovered|past participle] a new kind of frog.",
      ],
    ],
  },
  "past-irregular": {
    label: "past forms without -ed",
    groups: [
      [
        "{Last week|past time}, the workers [laid|past tense] new tracks across the plain.",
        "In 1850, each worker {was|be verb} [paid|past participle] in silver.",
        "{In 1920|past time}, a newspaper [said|past tense] that the river was rising.",
        "~Most birds {still|general fact} [lay|present tense] their eggs in spring.",
        "By 1900, the town {had|have verb} [become|past participle] a center of trade.",
      ],
      [
        "{In 1850|past time}, the town [began|past tense] to grow quickly.",
        "The river [became|past tense] wider {after the flood|past time}.",
        "~{Today|present time}, many farmers still [grow|present tense] rice here.",
        "The artist [wrote|past tense] a letter {in 1820|past time}.",
        "The first stones {were|be verb} [laid|past participle] by hand.",
      ],
    ],
  },
  "ing": {
    label: "-ing forms",
    groups: [
      [
        "Scientists {are|be verb} [testing|-ing form] the new material.",
        "{By|preposition} [measuring|-ing form] the shadows, they estimated the height.",
        "The glacier {is|be verb} [melting|-ing form] faster than before.",
        "~The plants {can|modal verb} [survive|base verb] without much rain.",
        "The plant lives {by|preposition} [storing|-ing form] water in its stem.",
      ],
      [
        "{After|preposition} [leaving|-ing form] the nest, the young birds learn to hunt.",
        "The sea level {is|be verb} [rising|-ing form] every year.",
        "~The team {was|be verb} [rescued|past participle] by a passing ship.",
        "Birds save energy {by|preposition} [flying|-ing form] in groups.",
        "Many cities {are|be verb} [growing|-ing form] quickly.",
      ],
    ],
  },
  "of-on-or": {
    label: "“of”, “on” or “or”",
    groups: [
      [
        "The success of the crop {depends} [on|depend on] rainfall.",
        "A wide {range} [of|a range of] animals live here.",
        "Travelers crossed the river {by boat|choice 1} [or|or] {on foot|choice 2}.",
        "The farmers {relied} [on|rely on] the river for water.",
        "The roof is {made} [of|made of] wood.",
      ],
      [
        "The study {focused} [on|focus on] young birds.",
        "Is the rock {natural|choice 1} [or|or] {made by people|choice 2}?",
        "The northern {part} [of|part of] the island is dry.",
        "The settlers {lived} [on|on an island] a small {island}.",
        "{Most} [of|most of] the seeds fell near the tree.",
      ],
    ],
  },
  "and-as-at": {
    label: "“and”, “as”, “at” or “any”",
    groups: [
      [
        "Birds, {bats|noun} [and|and] {insects|noun} can all fly.",
        "These plants are {used} [as|used as] medicine.",
        "The farm produces {milk|noun} [and|and] {cheese|noun}.",
        "~There was {not} [any|not … any] food left.",
        "The second test gave {the same} results [as|the same … as] the first.",
      ],
      [
        "The stone was {as hard} [as|as … as] iron.",
        "The metal is {light|adjective} [and|and] {strong|adjective}.",
        "~The shop opens [at|at + time] {nine} every morning.",
        "The old mill now {serves} [as|serve as] a museum.",
        "{The wings|plural subject} of the bird [are|are] black.",
      ],
    ],
  },
  "th-words": {
    label: "small words with th-",
    groups: [
      [
        "{Bees} visit flowers because [they|= bees] need food.",
        "Scientists found a {cave} [that|= cave] had been closed for centuries.",
        "{Many people} changed [their|= people’s] minds.",
        "The new bridge is {longer} [than|longer than] the old one.",
        "~{The seeds} are small, but birds can easily find [them|= seeds].",
      ],
      [
        "The {tools} were heavy, so workers moved [them|= tools] by cart.",
        "The sun rises in [the|only one] {east}.",
        "{Whales} breathe air, so [they|= whales] must come to the surface.",
        "A desert is a {place} [that|= place] gets very little rain.",
        "~{Elephants} use [their|= elephants’] long trunks to drink.",
      ],
    ],
  },
  "prepositions": {
    label: "prepositions",
    groups: [
      [
        "The river {flows} [into|flow into] a wide lake.",
        "Light {passes} [through|pass through] the glass.",
        "Paper is {made} [from|made from] wood.",
        "The book is [about|about + topic] {the history of the city}.",
        "The soup is served [with|with + thing] {bread}.",
      ],
      [
        "The city is {famous} [for|famous for] its markets.",
        "The ice {turned} [into|turn into] water.",
        "Plants cannot live [without|not having] {water}.",
        "The train runs [from|from … to] the city {to} the coast.",
        "[Despite|despite + noun] {the rain|noun}, the game continued.",
      ],
    ],
  },
  "connectors": {
    label: "linking words",
    groups: [
      [
        "The plants grow quickly [when|time] {the rain returns}.",
        "The road closed [because|reason] {snow blocked the pass}.",
        "The metal is {light} [but|contrast] very {strong}.",
        "Wash the fruit [before|which comes first] {you eat it}.",
        "The lake looks {calm}, [although|contrast] {strong currents} move below.",
      ],
      [
        "My brother cooked [while|same time] {I set the table}.",
        "The crops failed [because|reason] {there was no rain}.",
        "Lock the door [before|which comes first] {you leave}.",
        "The test was {difficult}, [but|contrast] everyone {passed}.",
        "Ice melts [when|time] {it gets warm}.",
      ],
    ],
  },
  "reference-words": {
    label: "words that point to a noun",
    groups: [
      [
        "The artist painted {people} [who|= people] lived in the village.",
        "The old {tools} were heavier than the new [ones|= tools].",
        "{The whale} feeds [its|= the whale’s] young for several months.",
        "Some {birds} eat seeds, and [others|= other birds] eat insects.",
        "~[Every|one at a time] {house|singular noun} on the street has a garden.",
      ],
      [
        "{The cave} is famous because [it|= the cave] is very deep.",
        "The {teacher} [who|= teacher] wrote the book lives here.",
        "[Another|one more] {reason|singular noun} is the cost.",
        "~There is [less|smaller amount] {water} in the lake this year.",
        "The doctor helped [anyone|any person] {who was sick}.",
      ],
    ],
  },
  "context-clues": {
    label: "clues in the sentence",
    groups: [
      [
        "{Without enough rain|clue}, the young plants began to [wither|dry out].",
        "The box was so [heavy|hard to lift] that {two people had to lift it|clue}.",
        "The cave was completely [dark|no light], so they {carried lamps|clue}.",
        "{A thick coat|clue} keeps the animal [warm|not cold] in winter.",
        "The market was {crowded|clue} and [noisy|full of sound] all morning.",
      ],
      [
        "The river was too [deep|not shallow] to {walk across|clue}.",
        "The bread was {a week old|clue} and very [hard|not soft].",
        "{After the long walk|clue}, the children felt [tired|needing rest].",
        "The knife was not [sharp|good for cutting] enough to {cut the rope|clue}.",
        "The road was [empty|no one there] because {everyone was at home|clue}.",
      ],
    ],
  },
  "academic-words": {
    label: "common academic words",
    groups: [
      [
        "The finding had a major [impact|impact on] {on} medicine.",
        "The data provide strong [evidence|evidence for] {for} the theory.",
        "Water is an important {natural} [resource|natural resource].",
        "Climate is one [factor|a cause] {that affects} plant growth.",
        "Clean water is [necessary|necessary for] {for} good health.",
      ],
      [
        "The new law had a positive [effect|effect on] {on} trade.",
        "The report gives two [reasons|reasons for] {for} the change.",
        "Scientists found a [solution|solution to] {to} the problem.",
        "Farmers {play} an important [role|play a role in] {in} the economy.",
        "The two groups [differ|differ in] {in} size.",
      ],
    ],
  },
  "spell-ly": {
    label: "spelling -ly endings",
    groups: [
      [
        "The workers [carefully|careful + ly] removed the old stones.",
        "The new engine was [successfully|successful + ly] tested.",
        "Bears [usually|usual + ly] sleep in winter.",
        "~The two species are [closely|close + ly] related.",
        "The ice [gradually|gradual + ly] melted in the spring.",
      ],
      [
        "The lake froze [completely|complete + ly] that winter.",
        "~Birds can [easily|easy → easily] find the seeds.",
        "The bridge was [probably|probable → probably] built by local workers.",
        "The birds returned [safely|safe + ly] to the nest.",
        "The seeds were [carefully|careful + ly] stored in jars.",
      ],
    ],
  },
  "spell-y-i": {
    label: "spelling when y changes to i",
    groups: [
      [
        "Several [communities|community → communities] share the same river.",
        "The team has published three [studies|study → studies] on sleep.",
        "The baby was [carried|carry → carried] across the river.",
        "~The [valleys|valley + s] are green in spring.",
        "The plants need water in the [earliest|early → earliest] weeks of growth.",
      ],
      [
        "Many [families|family → families] moved to the city.",
        "The lake [dried|dry → dried] up last summer.",
        "This puzzle is [easier|easy → easier] than the last one.",
        "~The children [played|play + ed] beside the lake.",
        "Small farming [communities|community → communities] grew beside the road.",
      ],
    ],
  },
  "spell-double": {
    label: "spelling double letters",
    groups: [
      [
        "The ship [stopped|stop → stopped] near the island.",
        "Many [shoppers|shop → shoppers] came to the market.",
        "Each island has a [different|double f] climate.",
        "~The door [opened|open + ed] with a loud noise.",
        "Snow fell at the [beginning|begin → beginning] of the month.",
      ],
      [
        "The team [planned|plan → planned] the trip carefully.",
        "The children were [running|run → running] on the beach.",
        "Clean water is [necessary|one c, double s] for good health.",
        "~The farmers [visited|visit + ed] the market.",
        "Thick columns [support|double p] the roof.",
      ],
    ],
  },
  "spell-e": {
    label: "spelling words that end in -e",
    groups: [
      [
        "The bakers are [making|make → making] bread.",
        "By [using|use → using] less water, farms save money.",
        "The factory [reduced|reduce → reduced] its prices last year.",
        "~The road was [completely|complete + ly] blocked.",
        "The children are [writing|write → writing] letters.",
      ],
      [
        "The river is [rising|rise → rising] quickly.",
        "The old wall was [removed|remove → removed] last year.",
        "The birds are [leaving|leave → leaving] for the south.",
        "~The tools were [safely|safe + ly] stored in a box.",
        "The company is [moving|move → moving] to a new building.",
      ],
    ],
  },
  "spell-vowels": {
    label: "tricky spellings",
    groups: [
      [
        "The leaves [receive|ei after c] less light in winter.",
        "The two groups lived in [separate|sep-a-rate] valleys.",
        "People changed the [environment|n before -ment] by clearing forests.",
        "The [government|n before -ment] built new roads.",
        "~The children did not [believe|ie after l] the story.",
      ],
      [
        "The [temperature|temper + ature] fell during the night.",
        "The goal was hard to [achieve|ie after h].",
        "The laboratory bought new [equipment|equip + ment].",
        "The plan was [successful|ends in one l].",
        "~The library is a [quiet|-iet, not -ite] place.",
      ],
    ],
  },
};

/** Two new sentences for each content word a passage can blank. */
export const wordReviews: Record<string, [string, string]> = {
  regular: [
    "The village held a market {at|preposition} [regular|adjective] {times|noun} each month.",
    "The heart has {a|article} [regular|adjective] {beat|noun}.",
  ],
  carry: [
    "{Strong rivers|plural subject} [carry|verb without -s] sand to the sea.",
    "The bridge {can|modal verb} [carry|base verb] heavy trucks.",
  ],
  bays: [
    "Ships waited in {the|article} {quiet|adjective} [bays|plural noun] during storms.",
    "{Several|more than one} [bays|plural noun] along the coast are safe for ships.",
  ],
  support: [
    "{Thick columns|subject} [support|verb] {the roof|object}.",
    "Strong roots {can|modal verb} [support|base verb] a tall tree.",
  ],
  community: [
    "{The|article} {whole|adjective} [community|noun] helped to build the well.",
    "{A|article} {fishing|adjective} [community|noun] lives beside the bay.",
  ],
  small: [
    "Even {a|article} [small|adjective] {change|noun} in heat can harm the fish.",
    "The village was {too|too} [small|adjective] for a school.",
  ],
  water: [
    "Camels can live for days {without|preposition} [water|noun].",
    "The boat slowly filled {with|preposition} [water|noun].",
  ],
  common: [
    "Colds {are|be verb} [common|adjective] in winter.",
    "Rain {is|be verb} very [common|adjective] in this region.",
  ],
  usually: [
    "The birds [usually|adverb] {return|verb} in early spring.",
    "The shop [usually|adverb] {closes|verb} at six.",
  ],
  simple: [
    "The puzzle has {a|article} [simple|adjective] {solution|noun}.",
    "The rules of the game {are|be verb} [simple|adjective].",
  ],
  have: [
    "{The rivers|plural subject} [have|verb without -s] {changed|past participle} their course many times.",
    "{Most birds|plural subject} [have|verb without -s] light bones.",
  ],
  recently: [
    "The museum {was|be verb} [recently|adverb] {repaired|past participle}.",
    "Scientists have [recently|adverb] {found|past participle} a new kind of frog.",
  ],
  suggest: [
    "{The marks|plural subject} [suggest|verb without -s] that the tool was used often.",
    "{The results|plural subject} [suggest|verb without -s] that sleep helps memory.",
  ],
  repeated: [
    "After [repeated|adjective] {attempts|noun}, the climbers reached the top.",
    "The [repeated|adjective] {floods|noun} damaged the farms.",
  ],
  memories: [
    "The song brought back {happy|adjective} [memories|plural noun] of childhood.",
    "Old photographs bring back {many|more than one} [memories|plural noun].",
  ],
  containers: [
    "The seeds were stored in {several|more than one} clay [containers|plural noun].",
    "{These|more than one} [containers|plural noun] keep food fresh.",
  ],
  liquid: [
    "The metal becomes [liquid|adjective] when it {is heated|clue}.",
    "Oil is {a|article} [liquid|noun] at room temperature.",
  ],
  opening: [
    "Light entered through {an|article} [opening|noun] in the wall.",
    "Bees fly in through {a|article} {narrow|adjective} [opening|noun].",
  ],
  carefully: [
    "The old maps {were|be verb} [carefully|adverb] {stored|past participle} in a dry room.",
    "She [carefully|adverb] {opened|verb} the old book.",
  ],
  markings: [
    "The butterfly has {bright|adjective} [markings|plural noun] on its wings.",
    "{These|more than one} [markings|plural noun] help the animal hide.",
  ],
  hours: [
    "The storm lasted for {several|more than one} [hours|plural noun].",
    "The trip takes {three|more than one} [hours|plural noun] by train.",
  ],
  frequently: [
    "Farmers in the region [frequently|adverb] {face|verb} long droughts.",
    "The road {is|be verb} [frequently|adverb] {closed|past participle} by snow.",
  ],
  lichen: [
    "{A|article} {gray|adjective} [lichen|noun] covered the old stone wall.",
    "{The|article} [lichen|noun] grows slowly on bare rock.",
  ],
  actually: [
    "The “stones” {were|be verb} [actually|adverb] fossil eggs.",
    "The whale {is|be verb} [actually|adverb] a mammal, not a fish.",
  ],
  partnership: [
    "The two companies {formed a|verb} [partnership|noun] to build the ship.",
    "{The|article} [partnership|noun] {between|preposition} the two schools helped students.",
  ],
  different: [
    "Each island has {a|article} [different|adjective] {climate|noun} from the next.",
    "The two languages {are|be verb} very [different|adjective].",
  ],
  provides: [
    "{The forest|singular subject} now [provides|verb with -s] food for many animals.",
    "{The river|singular subject} [provides|verb with -s] water for the whole valley.",
  ],
  structure: [
    "{The|article} [structure|noun] {of|of} the bridge has not changed.",
    "Scientists studied {the|article} [structure|noun] {of|of} the crystal.",
  ],
  uses: [
    "When it is hungry, {the spider|singular subject} [uses|verb with -s] its web to catch insects.",
    "{The bird|singular subject} [uses|verb with -s] mud to build its nest.",
  ],
  directs: [
    "{A sign|singular subject} at the gate [directs|verb with -s] visitors to the garden.",
    "{A police officer|singular subject} [directs|verb with -s] the traffic every morning.",
  ],
  outward: [
    "The city slowly {spread|verb} [outward|adverb] from the harbor.",
    "The branches {grow|verb} [outward|adverb] from the trunk.",
  ],
  down: [
    "Cold air {moves|verb} [down|adverb] the mountain at night.",
    "The sun {went|verb} [down|adverb] behind the hills.",
  ],
  side: [
    "Trees grew on {each|one at a time} [side|singular noun] of the road.",
    "The house is on {the|article} {other|adjective} [side|singular noun] of the river.",
  ],
  traditionally: [
    "The dance {was|be verb} [traditionally|adverb] {performed|past participle} at weddings.",
    "Bread {is|be verb} [traditionally|adverb] {baked|past participle} in a clay oven here.",
  ],
  temporary: [
    "The workers lived in [temporary|adjective] {houses|noun} for one summer.",
    "The job {was|be verb} only [temporary|adjective], so she soon left.",
  ],
  frames: [
    "The windows have {thick wooden|adjective} [frames|plural noun].",
    "{Both|more than one} picture [frames|plural noun] are made of wood.",
  ],
  store: [
    "{The|article} {department|noun} [store|noun] closes at nine.",
    "The family opened {a|article} small shoe [store|noun].",
  ],
  began: [
    "The war [began|past tense] {in the winter of that year|past time}.",
    "{In 1900|past time}, the family [began|past tense] a new life in the city.",
  ],
  shoppers: [
    "The new street attracted {many|more than one} [shoppers|plural noun].",
    "{Several|more than one} [shoppers|plural noun] waited outside the store.",
  ],
  choose: [
    "Students {may|modal verb} [choose|base verb] their own topic.",
    "Birds {can|modal verb} [choose|base verb] the safest place for a nest.",
  ],
  directly: [
    "The heat {comes|verb} [directly|adverb] from the sun.",
    "The path {leads|verb} [directly|adverb] to the beach.",
  ],
  open: [
    "The seeds were scattered across {an|article} [open|adjective] {field|noun}.",
    "The museum {is|be verb} [open|adjective] every day except Monday.",
  ],
  reduced: [
    "The new road [reduced|past tense] travel time {last year|past time}.",
    "The number of birds {was|be verb} [reduced|past participle] by the cold winter.",
  ],
  costs: [
    "The company tried to lower {its|its} [costs|plural noun].",
    "{Both|more than one} [costs|plural noun] rose after the storm.",
  ],
  encouraged: [
    "Low prices [encouraged|past tense] people to travel more {last year|past time}.",
    "The children {were|be verb} [encouraged|past participle] to read every day.",
  ],
  formations: [
    "Visitors come to see {the strange rock|noun} [formations|plural noun].",
    "{These|more than one} cloud [formations|plural noun] often bring rain.",
  ],
  slowly: [
    "The ship [slowly|adverb] {moved|verb} through the ice.",
    "The old man {spoke|verb} [slowly|adverb] and clearly.",
  ],
  tiny: [
    "The insect {is|be verb} so [tiny|adjective] that it is hard to see.",
    "{A|article} [tiny|adjective] {hole|noun} let water into the boat.",
  ],
  drop: [
    "{A single|one at a time} [drop|singular noun] of ink colored the whole glass.",
    "There was {not a|one at a time} [drop|singular noun] of water left in the bottle.",
  ],
  infants: [
    "{Most|more than one} [infants|plural noun] sleep for much of the day.",
    "Doctors studied {forty|more than one} [infants|plural noun] and their mothers.",
  ],
  distinguish: [
    "Few people {can|modal verb} [distinguish|base verb] the two species.",
    "Babies {can|modal verb} [distinguish|base verb] their mother’s voice from others.",
  ],
  languages: [
    "The islanders speak {three|more than one} [languages|plural noun].",
    "{Many|more than one} [languages|plural noun] share words for family members.",
  ],
  heard: [
    "The explosion {was|be verb} [heard|past participle] in the next town.",
    "{Last night|past time}, we [heard|past tense] a strange noise.",
  ],
  ability: [
    "Owls have {the|article} [ability|noun] {to|to} see in the dark.",
    "Humans have {the|article} [ability|noun] {to|to} learn many languages.",
  ],
  narrows: [
    "{The river|singular subject} [narrows|verb with -s] near the bridge.",
    "{The road|singular subject} [narrows|verb with -s] before it enters the village.",
  ],
  method: [
    "The team tested {a|article} {new|adjective} [method|singular noun] for cleaning water.",
    "{This|one} [method|singular noun] saves time and money.",
  ],
  drying: [
    "The fishermen {are|be verb} [drying|-ing form] their nets in the sun.",
    "{After|preposition} [drying|-ing form] the leaves, workers pack them into boxes.",
  ],
  removes: [
    "When it is clean, {the filter|singular subject} [removes|verb with -s] more dust from the air.",
    "{The machine|singular subject} [removes|verb with -s] salt from sea water.",
  ],
  moisture: [
    "The soil holds {enough|enough} [moisture|noun] for the plants.",
    "Dry air takes {the|article} [moisture|noun] out of the skin.",
  ],
  bacteria: [
    "{Harmful|adjective} [bacteria|plural noun] can grow in warm milk.",
    "{Some|more than one} [bacteria|plural noun] help us digest food.",
  ],
  salt: [
    "Sea water {contains|verb} a lot of [salt|noun].",
    "People used [salt|noun] {to keep meat fresh|clue}.",
  ],
  way: [
    "Trade was {an important|adjective} [way|noun] {to|to} share ideas.",
    "Walking is {a|article} good [way|noun] {to|to} stay healthy.",
  ],
  communities: [
    "{Several|more than one} [communities|plural noun] share the same river.",
    "{Many|more than one} small [communities|plural noun] have no hospital.",
  ],
  clay: [
    "The potter shaped {the wet|adjective} [clay|noun] into a bowl.",
    "The bricks were {made of|preposition} dried [clay|noun].",
  ],
  laid: [
    "{Last week|past time}, the workers [laid|past tense] new tracks across the plain.",
    "The first stones {were|be verb} [laid|past participle] by hand.",
  ],
  groundwork: [
    "Early studies {provided the|verb} [groundwork|noun] {for|preposition} later research.",
    "The talks {laid the|verb} [groundwork|noun] {for|preposition} peace.",
  ],
  ropes: [
    "The sailors pulled hard on {the thick|adjective} [ropes|plural noun].",
    "{Two|more than one} strong [ropes|plural noun] held the boat.",
  ],
  provided: [
    "{Last year|past time}, the school [provided|past tense] free meals.",
    "Maps {are|be verb} [provided|past participle] at the entrance.",
  ],
  materials: [
    "Wood and stone are {common building|adjective} [materials|plural noun].",
    "{These|more than one} [materials|plural noun] do not burn easily.",
  ],
  weak: [
    "The old bridge {was too|be verb} [weak|adjective] to carry a truck.",
    "The light {was|be verb} [weak|adjective], so she could not read.",
  ],
  people: [
    "{Many|more than one} [people|plural noun] came to watch the race.",
    "{Most|more than one} [people|plural noun] sleep at night.",
  ],
  food: [
    "The bear stores fat when [food|noun] is {easy to find|clue}.",
    "The birds eat insects when other [food|noun] is {scarce|clue}.",
  ],
  shelter: [
    "The hikers found [shelter|noun] {from|preposition} the storm in a cave.",
    "Trees {give|verb} animals [shelter|noun] {from|preposition} the rain.",
  ],
  person: [
    "{Only one|one at a time} [person|singular noun] can use the machine at a time.",
    "{Each|one at a time} [person|singular noun] received a ticket.",
  ],
  only: [
    "The shop opens [only|adverb] {on weekends}.",
    "The plant grows [only|adverb] {in deserts}.",
  ],
  distance: [
    "The ship was visible from {a great|adjective} [distance|noun].",
    "{The|article} [distance|noun] {between|preposition} the two cities is short.",
  ],
  shadows: [
    "Tall trees {cast|verb} long [shadows|plural noun] in the evening.",
    "Puppets make {funny|adjective} [shadows|plural noun] on the wall.",
  ],
  convey: [
    "A good map {can|modal verb} [convey|base verb] a lot of information.",
    "A few words {can|modal verb} [convey|base verb] strong feelings.",
  ],
  mood: [
    "Slow music can create {a sad|adjective} [mood|noun].",
    "Sunny weather put everyone in {a good|adjective} [mood|noun].",
  ],
  often: [
    "It [often|adverb] {rains|verb} here in spring.",
    "Cats [often|adverb] {sleep|verb} during the day.",
  ],
  light: [
    "Plants turn toward {the|article} [light|noun] {from the window|clue}.",
    "{The|article} [light|noun] {of the moon|clue} covered the field.",
  ],
  allows: [
    "{A thick coat|singular subject} [allows|verb with -s] the fox to live in the snow.",
    "{The new bridge|singular subject} [allows|verb with -s] trucks to cross the river.",
  ],
  useful: [
    "A map {is|be verb} [useful|adjective] when you visit a new city.",
    "The book gives {some|some} [useful|adjective] {advice|noun}.",
  ],
  personal: [
    "The letters describe {her|her} [personal|adjective] {life|noun} at home.",
    "Do not share [personal|adjective] {information|noun} with strangers.",
  ],
  pieces: [
    "The vase {broke into|verb} several [pieces|plural noun].",
    "The game has {thirty|more than one} small [pieces|plural noun].",
  ],
  clothing: [
    "{Warm|adjective} [clothing|noun] is essential in the mountains.",
    "The shop sells {children’s|noun’s} [clothing|noun] and shoes.",
  ],
  represent: [
    "{The stars|subject} on the map [represent|verb] {large cities|object}.",
    "{These lines|subject} [represent|verb] {rivers|object}.",
  ],
  performances: [
    "The theater offers {two|more than one} [performances|plural noun] each day.",
    "{Several|more than one} [performances|plural noun] were canceled after the fire.",
  ],
  create: [
    "Volcanoes {can|modal verb} [create|base verb] new islands.",
    "The artist wanted {to|to} [create|base verb] something new.",
  ],
  emotional: [
    "The film has {a very|article} [emotional|adjective] {ending|noun}.",
    "Music can cause {an|article} [emotional|adjective] {response|noun}.",
  ],
  never: [
    "Penguins have wings, {but|contrast} they [never|adverb] fly.",
    "The sun [never|adverb] {sets|verb} there in summer.",
  ],
  listens: [
    "{The doctor|singular subject} [listens|verb with -s] to each patient carefully.",
    "{A good teacher|singular subject} [listens|verb with -s] to her students.",
  ],
  species: [
    "{This rare|one} [species|noun] of frog lives in only one valley.",
    "Two new [species|noun] {of|of} bird were found on the island.",
  ],
  shells: [
    "Children {collected|verb} [shells|plural noun] on {the beach|clue}.",
    "Snails carry {their|their} [shells|plural noun] on their backs.",
  ],
  survival: [
    "Water is necessary for {the|article} [survival|noun] {of|of} plants.",
    "Food is the key to {the|article} [survival|noun] {of|of} the herd.",
  ],
  resources: [
    "Forests and rivers are {natural|adjective} [resources|plural noun].",
    "The country is {rich in|adjective} natural [resources|plural noun].",
  ],
  scarce: [
    "Water {is|be verb} [scarce|adjective] {in the desert|clue}.",
    "Food {became|verb} [scarce|adjective] {during the war|clue}.",
  ],
  special: [
    "The scientists wore [special|adjective] {suits|noun} to stay safe.",
    "Divers need [special|adjective] {equipment|noun} to work under water.",
  ],
  help: [
    "{Good shoes|subject} [help|verb] {runners|object} avoid injuries.",
    "Maps {can|modal verb} [help|base verb] visitors in a new city.",
  ],
  find: [
    "Bees {can|modal verb} [find|base verb] their way back to the hive.",
    "It {is hard to|to} [find|base verb] water in the desert.",
  ],
  feathers: [
    "The bird cleaned {its|its} [feathers|plural noun] with its beak.",
    "Owls have {soft|adjective} [feathers|plural noun] and fly quietly.",
  ],
  wings: [
    "The eagle spread {its|its} [wings|plural noun] and flew away.",
    "{Both|more than one} [wings|plural noun] of the plane were damaged.",
  ],
  sensitive: [
    "Dogs have {a very|article} [sensitive|adjective] {sense|noun} of smell.",
    "The skin of a baby {is|be verb} [sensitive|adjective] to the sun.",
  ],
  dams: [
    "Engineers built {two|more than one} [dams|plural noun] to control the river.",
    "Beavers build {several|more than one} [dams|plural noun] across the stream.",
  ],
  creates: [
    "When it is running, {the machine|singular subject} [creates|verb with -s] a lot of noise.",
    "{The festival|singular subject} [creates|verb with -s] many jobs every summer.",
  ],
  lake: [
    "The boats crossed {the|article} [lake|noun] to reach the other shore.",
    "Fish live in {the|article} [lake|noun] near the village.",
  ],
  habitat: [
    "The forest is {the natural|adjective} [habitat|noun] {of|of} the owl.",
    "The panda is losing {its|its} [habitat|noun].",
  ],
  surface: [
    "Leaves floated on {the|article} [surface|noun] {of|of} the pond.",
    "{The|article} [surface|noun] {of|of} the moon is covered with dust.",
  ],
  rocks: [
    "{Falling|adjective} [rocks|plural noun] blocked the mountain road.",
    "Lizards rest on {warm|adjective} [rocks|plural noun] in the sun.",
  ],
  heating: [
    "The sun {is|be verb} [heating|-ing form] the sand.",
    "{By|preposition} [heating|-ing form] the metal, workers can bend it.",
  ],
  releases: [
    "{The factory|singular subject} now [releases|verb with -s] warm water into the river.",
    "{The plant|singular subject} [releases|verb with -s] a sweet smell at night.",
  ],
  energy: [
    "The sun gives plants [energy|noun] {to|to} grow.",
    "Running {uses|verb} a lot of [energy|noun].",
  ],
  falls: [
    "{Snow|singular subject} [falls|verb with -s] here every winter.",
    "{The temperature|singular subject} [falls|verb with -s] quickly after sunset.",
  ],
  night: [
    "Bats {sleep by day|clue} and hunt {at|preposition} [night|noun].",
    "The stars shine {at|preposition} [night|noun].",
  ],
  air: [
    "The balloon was filled with {hot|adjective} [air|noun].",
    "Fresh [air|noun] came through {the open window|clue}.",
  ],
  drops: [
    "{A few|more than one} [drops|plural noun] of rain fell on the window.",
    "Add {three|more than one} [drops|plural noun] of oil to the machine.",
  ],
  valleys: [
    "The river runs through {several|more than one} deep [valleys|plural noun].",
    "{Many|more than one} [valleys|plural noun] were formed by ice.",
  ],
  wind: [
    "{A strong|adjective} [wind|noun] {blew|clue} the leaves away.",
    "{The|article} [wind|noun] {blew|clue} hard all night.",
  ],
  leaves: [
    "{The train|singular subject} [leaves|verb with -s] at noon every day.",
    "{The last bus|singular subject} [leaves|verb with -s] at midnight.",
  ],
  dry: [
    "The ground was {hard|adjective} {and|and} [dry|adjective] after months without rain.",
    "Keep the matches in {a|article} [dry|adjective] {place|noun}.",
  ],
  fall: [
    "In autumn, {the leaves|plural subject} [fall|verb without -s] from the trees.",
    "Prices {may|modal verb} [fall|base verb] after the harvest.",
  ],
  cells: [
    "The human body contains {many kinds of|more than one} [cells|plural noun].",
    "Blood carries oxygen to {the|article} [cells|plural noun] {of the body|clue}.",
  ],
  brain: [
    "{The|article} [brain|noun] {controls the rest of the body|clue}.",
    "{The human|adjective} [brain|noun] uses a lot of energy.",
  ],
  impulses: [
    "Nerves carry {electrical|adjective} [impulses|plural noun] through the body.",
    "{These|more than one} [impulses|plural noun] travel along the nerves.",
  ],
  systems: [
    "Computer [systems|plural noun] {store|verb without -s} the bank’s records.",
    "{Both|more than one} [systems|plural noun] use the same software.",
  ],
  processing: [
    "The factory is used {for|preposition} food [processing|noun].",
    "The {data|noun} [processing|noun] took three days.",
  ],
  information: [
    "The guide gave us {useful|adjective} [information|noun] about the castle.",
    "The website has a lot of [information|noun] {about|preposition} trains.",
  ],
  muscles: [
    "Swimming makes {your|your} [muscles|plural noun] stronger.",
    "The heart is one of {the|article} strongest [muscles|plural noun] in the body.",
  ],
  inner: [
    "{The|article} [inner|adjective] {walls|noun} of the castle were painted white.",
    "{The|article} [inner|adjective] {part|noun} of the fruit is soft.",
  ],
  body: [
    "Exercise is good for {the|article} [body|noun] and {the mind|clue}.",
    "{The human|adjective} [body|noun] needs water every day.",
  ],
  adjusts: [
    "{The camera|singular subject} [adjusts|verb with -s] to the light by itself.",
    "{The eye|singular subject} [adjusts|verb with -s] slowly to the dark.",
  ],
  same: [
    "The twins wore {the|article} [same|adjective] {coat|noun}.",
    "Both buses leave at {the|article} [same|adjective] {time|noun}.",
  ],
  activity: [
    "Swimming is {a popular summer|adjective} [activity|noun].",
    "Fishing is {an important|adjective} [activity|noun] in the village.",
  ],
  times: [
    "She read the letter {three|more than one} [times|plural noun].",
    "The team tried {several|more than one} [times|plural noun] before it won.",
  ],
  skills: [
    "The course teaches {basic computer|adjective} [skills|plural noun].",
    "Children learn {many|more than one} new [skills|plural noun] at school.",
  ],
  become: [
    "Small streams {can|modal verb} [become|base verb] rivers after heavy rain.",
    "A hobby {may|modal verb} [become|base verb] a job.",
  ],
  approach: [
    "The team tried {a new|adjective} [approach|noun] {to|preposition} the problem.",
    "{This|one} [approach|noun] saves time and money.",
  ],
  involves: [
    "{The job|singular subject} [involves|verb with -s] a lot of travel.",
    "{The game|singular subject} [involves|verb with -s] two teams of six players.",
  ],
  reasoning: [
    "The judge explained {the|article} [reasoning|noun] {behind|preposition} the decision.",
    "The essay shows {clear|adjective} [reasoning|noun] and good examples.",
  ],
  observations: [
    "The scientist wrote {her|her} [observations|plural noun] in a notebook.",
    "{These|more than one} [observations|plural noun] support the theory.",
  ],
  develop: [
    "{Young birds|plural subject} [develop|verb without -s] strong wings before they fly.",
    "Children {can|modal verb} [develop|base verb] new skills quickly.",
  ],
  arguments: [
    "The lawyer presented {two|more than one} strong [arguments|plural noun].",
    "{Both|more than one} [arguments|plural noun] have weak points.",
  ],
  identify: [
    "Experts {can|modal verb} [identify|base verb] the bird by its song.",
    "The test helps doctors {to|to} [identify|base verb] the disease.",
  ],
  principles: [
    "The course covers {the basic|adjective} [principles|plural noun] of physics.",
    "The plan follows {two|more than one} simple [principles|plural noun].",
  ],
  considers: [
    "{The committee|singular subject} [considers|verb with -s] every request.",
    "{The judge|singular subject} [considers|verb with -s] each case with care.",
  ],
  needs: [
    "{A young plant|singular subject} [needs|verb with -s] water every day.",
    "{The old roof|singular subject} [needs|verb with -s] repair.",
  ],
  methods: [
    "Farmers use {several|more than one} [methods|plural noun] to keep insects away.",
    "{Both|more than one} [methods|plural noun] give the same result.",
  ],
  careful: [
    "{Be|be verb} [careful|adjective] when you cross the road.",
    "{A|article} [careful|adjective] {driver|noun} watches the road.",
  ],
  thinking: [
    "The puzzle requires {creative|adjective} [thinking|noun].",
    "The problem needs {clear|adjective} [thinking|noun].",
  ],
  asking: [
    "She improved her English {by|preposition} [asking|-ing form] questions.",
    "The visitors {are|be verb} [asking|-ing form] about the price.",
  ],
  really: [
    "The test was [really|adverb] {difficult|adjective}.",
    "The view from the top is [really|adverb] {beautiful|adjective}.",
  ],
  definition: [
    "The dictionary gives {a short|adjective} [definition|noun] {of|of} each word.",
    "The teacher asked for {a|article} clear [definition|noun] {of|of} the term.",
  ],
  may: [
    "It [may|modal verb] {rain|base verb} tomorrow, so take an umbrella.",
    "Some students [may|modal verb] {need|base verb} more time.",
  ],
  separate: [
    "The brothers sleep in [separate|adjective] {rooms|noun}.",
    "The two offices are in [separate|adjective] {buildings|noun}.",
  ],
  sensors: [
    "The doors open when [sensors|plural noun] {detect a visitor|clue}.",
    "{Several|more than one} [sensors|plural noun] measure the heat of the engine.",
  ],
  bottles: [
    "{The|article} [bottles|plural noun] were {filled with milk|clue}.",
    "The shop sells {glass|noun} [bottles|plural noun] of olive oil.",
  ],
  are: [
    "{The lakes|plural subject} [are|verb without -s] {frozen|adjective} in winter.",
    "{These birds|plural subject} [are|verb without -s] active at night.",
  ],
  making: [
    "The bakers {are|be verb} [making|-ing form] fresh bread.",
    "The company saves money {by|preposition} [making|-ing form] its own boxes.",
  ],
  plastics: [
    "{Many|more than one} [plastics|plural noun] can be used again.",
    "{Some|more than one} [plastics|plural noun] melt at low temperatures.",
  ],
  available: [
    "The book {is|be verb} [available|adjective] in most libraries.",
    "Fresh fruit {is|be verb} [available|adjective] all year.",
  ],
  technology: [
    "{Modern|adjective} [technology|noun] makes travel faster.",
    "{New|adjective} [technology|noun] helps doctors see inside the body.",
  ],
  limit: [
    "The city wants {to|to} [limit|base verb] the number of cars.",
    "Doctors {may|modal verb} [limit|base verb] visits to one hour.",
  ],
  sound: [
    "{The|article} [sound|noun] {of the bell|clue} woke everyone.",
    "{The|article} [sound|noun] {of thunder|clue} frightened the dog.",
  ],
  reaches: [
    "The path is steep, but {it|singular subject} [reaches|verb with -s] the top quickly.",
    "{The train|singular subject} [reaches|verb with -s] the coast in an hour.",
  ],
  ears: [
    "Rabbits have {long|adjective} [ears|plural noun].",
    "Loud music can hurt {your|your} [ears|plural noun].",
  ],
  device: [
    "A thermometer is {a|article} [device|noun] {that measures heat|clue}.",
    "The phone is {a useful|adjective} [device|noun].",
  ],
  produces: [
    "{The farm|singular subject} now [produces|verb with -s] milk and cheese.",
    "{The factory|singular subject} [produces|verb with -s] a thousand cars every week.",
  ],
  waves: [
    "{Large|adjective} [waves|plural noun] hit {the beach|clue} during the storm.",
    "The wind made {high|adjective} [waves|plural noun] {on the sea|clue}.",
  ],
  work: [
    "The engineers finished {their|their} [work|noun] in two years.",
    "The farmers stop [work|noun] {at sunset|clue}.",
  ],
  slow: [
    "The old train was [slow|adjective] {but comfortable|clue}.",
    "The [slow|adjective] {bus|noun} stopped in every village.",
  ],
  eventually: [
    "The rain [eventually|adverb] {stopped|verb} after three days.",
    "The lost dog [eventually|adverb] {found|verb} its way home.",
  ],
  metal: [
    "{Iron is|clue} a strong [metal|noun].",
    "Copper is {a|article} soft [metal|noun] {used in wires|clue}.",
  ],
  allowed: [
    "In the past, only men {were|be verb} [allowed|past participle] to vote.",
    "Visitors {are not|be verb} [allowed|past participle] to touch the paintings.",
  ],
  goods: [
    "The shop sells {electrical|adjective} [goods|plural noun].",
    "Trucks carry [goods|plural noun] {to the market|clue}.",
  ],
  encourage: [
    "{Teachers|subject} [encourage|verb] {students|object} to ask questions.",
    "Low prices {can|modal verb} [encourage|base verb] people to buy more.",
  ],
  literacy: [
    "The program {teaches reading|clue} to improve [literacy|noun].",
    "[Literacy|noun] is the ability {to read and write|clue}.",
  ],
  make: [
    "Bees {can|modal verb} [make|base verb] honey from flowers.",
    "It {is easy to|to} [make|base verb] mistakes.",
  ],
  individuals: [
    "The prize is open to {groups|clue} and [individuals|plural noun].",
    "{Many|more than one} [individuals|plural noun] gave money to the school.",
  ],
  exchange: [
    "{The students|subject} [exchange|verb] {letters|object} with a school in Peru.",
    "Travelers {can|modal verb} [exchange|base verb] money at the airport.",
  ],
  social: [
    "Ants are [social|adjective] {insects|noun} that live in large groups.",
    "Poverty is {a|article} serious [social|adjective] {problem|noun}.",
  ],
  offer: [
    "{Many museums|plural subject} [offer|verb without -s] free entry on Sundays.",
    "The school {can|modal verb} [offer|base verb] two new courses.",
  ],
  meet: [
    "{The two rivers|plural subject} [meet|verb without -s] near the city.",
    "The team {will|modal verb} [meet|base verb] again on Friday.",
  ],
  local: [
    "She reads {the|article} [local|adjective] {newspaper|noun} to learn about her town.",
    "[Local|adjective] {farmers|noun} sell their fruit at the town market.",
  ],
  member: [
    "She became {a|article} [member|noun] {of|of} the club.",
    "{Each|one at a time} [member|singular noun] of the team has a job.",
  ],
  pays: [
    "{The company|singular subject} now [pays|verb with -s] its workers every month.",
    "{The museum|singular subject} [pays|verb with -s] for the repairs.",
  ],
  amount: [
    "{A large|adjective} [amount|noun] {of|of} rain fell overnight.",
    "A small [amount|noun] {of|of} salt is enough.",
  ],
  protects: [
    "{The shell|singular subject} [protects|verb with -s] the turtle from enemies.",
    "{A helmet|singular subject} [protects|verb with -s] the head.",
  ],
  loss: [
    "The fire caused {a great|adjective} [loss|noun] {of|of} trees.",
    "{The|article} [loss|noun] {of|of} his job was a shock.",
  ],
  businesses: [
    "{Several|more than one} small [businesses|plural noun] opened on the street.",
    "{Many|more than one} [businesses|plural noun] close on Sundays.",
  ],
  take: [
    "{Plants|subject} [take|verb] {water|object} from the soil.",
    "The trip {may|modal verb} [take|base verb] three hours.",
  ],
  rounded: [
    "The river stones have smooth, [rounded|adjective] {edges|noun}.",
    "The hills have soft, [rounded|adjective] {tops|noun}.",
  ],
  soil: [
    "The farmer planted {seeds|clue} in the [soil|noun].",
    "Rich [soil|noun] {helps crops grow|clue}.",
  ],
  transmit: [
    "{These insects|subject} [transmit|verb] {diseases|object} to humans.",
    "Dirty water {can|modal verb} [transmit|base verb] diseases.",
  ],
  various: [
    "The museum has [various|adjective] {objects|noun} from many countries.",
    "The shop sells [various|adjective] {kinds|noun} of tea.",
  ],
  depth: [
    "Divers measured {the|article} [depth|noun] {of|of} the lake.",
    "{The|article} [depth|noun] {of|of} the snow surprised the hikers.",
  ],
};

/** One short rule per pattern, matched against the labels in sentence order. */
export const drillRules: [pattern: RegExp, rule: string][] = [
  [/modal verb/, "Can, may, must and will are modal verbs. The base verb follows."],
  [/helping verb/, "Do, does and did are helping verbs. The base verb follows."],
  [/to \+ base verb/, "After “to” here, use the base verb."],
  [/subject \+ verb \+ object/, "Between the subject and the object, use a verb."],
  [/noun \+ of/, "Between “the” and “of”, use a noun."],
  [/noun \+ to/, "“To” + verb after a noun tells you more about that noun."],
  [/be verb \+ (adverb \+ past participle)/, "Between “be” and a past participle, use an adverb."],
  [/be verb \+ past participle/, "“Be” + past participle shows what is done to something."],
  [/have verb \+ past participle/, "After have, has or had, use the past participle."],
  [/be verb \+ -ing/, "“Be” + -ing shows an action in progress."],
  [/preposition \+ -ing/, "After a preposition, the verb takes -ing."],
  [/preposition \+ noun/, "After a preposition, use a noun."],
  [/be verb \+ adjective/, "After a form of “be”, an adjective describes the subject."],
  [/adverb \+ (verb|adjective|past participle)|verb \+ adverb/, "An adverb describes a verb, an adjective or a past participle."],
  [/adjective \+ and \+ adjective/, "“And” joins two words of the same kind."],
  [/adjective \+ noun$/, "An adjective describes the noun that comes after it."],
  [/more than one|one of many/, "More than one: the noun is plural."],
  [/one at a time/, "Counted one at a time: the noun is singular."],
  [/no a or the/, "“Cost” can be counted. Without a, the or each, it needs -s."],
  [/two kinds/, "Two kinds means more than one: the noun is plural."],
  [/singular subject/, "One subject in the present: the verb takes -s."],
  [/plural subject/, "More than one in the present: the verb has no -s."],
  [/past time/, "A finished time in the past needs the past tense."],
  [/present time|general fact/, "Something true now needs the present tense."],
  [/= /, "This small word points to a noun in the sentence."],
  [/choice 1/, "“Or” joins two choices."],
  [/\+ and \+/, "“And” joins two words of the same kind."],
  [/^reason$/, "“Because” introduces a reason."],
  [/contrast/, "This word joins two ideas that contrast."],
  [/^time$/, "“When” tells you the time something happens."],
  [/^which comes first$/, "“Before” tells you which action comes first."],
  [/^same time$/, "“While” joins two actions at the same time."],
  [/ful \+ ly|ual \+ ly/, "Words that end in -l keep it: -l + ly makes double l."],
  [/e \+ ly/, "Keep the e before -ly."],
  [/le → \w+ly/, "When a word ends in -le, change it to -ly."],
  [/y → \w+i(es|ed|er|est|ly)$/, "After a consonant, change y to i before the ending."],
  [/y \+ (s|ed)$/, "After a vowel, keep the y."],
  [/(\w)([bdgmnprt]) → \w+\2\2/, "Double the last letter before -ed, -er or -ing."],
  [/(open|visit) \+ ed/, "The stress is at the start of the word, so the last letter isn’t doubled."],
  [/e → \w+(ing|ed)$/, "Drop the final e before -ing or -ed."],
  [/^(depend|rely|focus|live) on|^(flow|turn) into|^pass through|^(made|famous|used) |^(impact|effect|evidence|reasons|necessary|solution|differ|serve)/, "Learn these two words together."],
  [/clue/, "Another part of the sentence points to the meaning."],
];
