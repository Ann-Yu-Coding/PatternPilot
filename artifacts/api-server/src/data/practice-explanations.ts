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
  "set-lichens__b1": {
    word: "lichen",
    why: "“Each lichen” means one of the living things named in the first sentence; “each” takes a singular noun.",
  },
  "set-lichens__b2": {
    word: "actually",
    why: "“Is actually” corrects what you might expect, so it needs an adverb in -ly.",
  },
  "set-lichens__b3": {
    word: "partnership",
    why: "“A close partnership between” needs a noun: the relationship that joins them.",
  },
  "set-lichens__b4": {
    word: "different",
    why: "“Different organisms” describes the noun “organisms”, so it needs an adjective.",
  },
  "set-lichens__b5": {
    word: "The",
    why: "“The fungus” is one particular partner in the lichen, so it takes “the”.",
  },
  "set-lichens__b6": {
    word: "provides",
    why: "“The fungus provides”: one fungus, so the verb ends in -s.",
  },
  "set-lichens__b7": {
    word: "structure",
    why: "“A protective structure” needs a noun after the adjective “protective”.",
  },
  "set-lichens__b8": {
    word: "its",
    why: "“Its partner” means the partner that belongs with the fungus.",
  },
  "set-lichens__b9": {
    word: "uses",
    why: "“Its partner uses”: one partner, so the verb ends in -s.",
  },
  "set-lichens__b10": {
    word: "to",
    why: "“Uses sunlight to produce food”: “to” introduces the purpose.",
  },
  "set-arches__b1": {
    word: "rounded",
    why: "“The rounded shape” describes the arch, so it needs an adjective.",
  },
  "set-arches__b2": {
    word: "directs",
    why: "“The rounded shape directs”: one shape, so the verb ends in -s.",
  },
  "set-arches__b3": {
    word: "outward",
    why: "“Directs weight outward” tells you which way the weight goes: away from the center.",
  },
  "set-arches__b4": {
    word: "down",
    why: "“Outward and down” joins two directions.",
  },
  "set-arches__b5": {
    word: "each",
    why: "“Toward each support”: “support” is singular, so it takes “each”.",
  },
  "set-arches__b6": {
    word: "on",
    why: "“On either side” is the fixed phrase for the left and the right.",
  },
  "set-arches__b7": {
    word: "side",
    why: "“Either side”: “either” takes a singular noun.",
  },
  "set-arches__b8": {
    word: "traditionally",
    why: "“Traditionally placed” tells you how builders usually worked, so it needs an adverb in -ly.",
  },
  "set-arches__b9": {
    word: "temporary",
    why: "“Temporary wooden frames” were removed later, so they did not last.",
  },
  "set-arches__b10": {
    word: "frames",
    why: "“Temporary wooden frames”: with no “a” before it, the noun is plural and takes -s.",
  },
  "set-self-service__b1": {
    word: "store",
    why: "“Store owners” are the people who own the stores in the first sentence.",
  },
  "set-self-service__b2": {
    word: "began",
    why: "“Later, store owners began” is a past event; begin becomes began.",
  },
  "set-self-service__b3": {
    word: "shoppers",
    why: "“Allowing shoppers to choose” needs the people who shop, more than one of them.",
  },
  "set-self-service__b4": {
    word: "choose",
    why: "“Allowing shoppers to choose”: after “to”, the verb stays plain.",
  },
  "set-self-service__b5": {
    word: "directly",
    why: "“Choose products directly” tells you how they chose, so it needs an adverb in -ly.",
  },
  "set-self-service__b6": {
    word: "open",
    why: "“Open shelves” are shelves that customers can reach themselves.",
  },
  "set-self-service__b7": {
    word: "This",
    why: "“This change” points straight back to the sentence before: shoppers choosing for themselves.",
  },
  "set-self-service__b8": {
    word: "reduced",
    why: "“This change reduced” is a finished event in the past, so it ends in -ed.",
  },
  "set-self-service__b9": {
    word: "costs",
    why: "“Labor costs” means the money spent on workers; it is usually plural.",
  },
  "set-self-service__b10": {
    word: "encouraged",
    why: "“Reduced … and encouraged” pairs two past verbs.",
  },
  "set-cave-stone__b1": {
    word: "formations",
    why: "“These formations”: “these” takes a plural noun, so it ends in -s.",
  },
  "set-cave-stone__b2": {
    word: "when",
    why: "“Develop when rainwater passes” tells you the condition that starts the process.",
  },
  "set-cave-stone__b3": {
    word: "slowly",
    why: "“Slowly passes” tells you how the water moves, so it needs an adverb in -ly.",
  },
  "set-cave-stone__b4": {
    word: "through",
    why: "“Passes through the rock” means the water enters one side and comes out the other.",
  },
  "set-cave-stone__b5": {
    word: "soil",
    why: "“Through the soil above” is where rainwater goes before it reaches a cave.",
  },
  "set-cave-stone__b6": {
    word: "and",
    why: "“Passes through … and dissolves” joins two things the water does.",
  },
  "set-cave-stone__b7": {
    word: "tiny",
    why: "“Tiny amounts” tells you that very little mineral is carried away.",
  },
  "set-cave-stone__b8": {
    word: "of",
    why: "“Amounts of minerals”: “of” links the quantity to the material.",
  },
  "set-cave-stone__b9": {
    word: "As",
    why: "“As each drop hangs, it leaves” shows two things happening at the same time.",
  },
  "set-cave-stone__b10": {
    word: "drop",
    why: "“Each drop hangs” means one small amount of water; “each” takes a singular noun.",
  },
  "set-infant-sounds__b1": {
    word: "infants",
    why: "“Young infants” is another name for “babies”, so it is plural too.",
  },
  "set-infant-sounds__b2": {
    word: "distinguish",
    why: "“Can distinguish sounds” means they can tell one sound from another; “can” takes the plain verb.",
  },
  "set-infant-sounds__b3": {
    word: "from",
    why: "“Sounds from many languages” tells you where the sounds belong.",
  },
  "set-infant-sounds__b4": {
    word: "languages",
    why: "“Many languages”: “many” takes a plural noun.",
  },
  "set-infant-sounds__b5": {
    word: "ones",
    why: "“Including ones they have never heard”: “ones” stands for “languages”.",
  },
  "set-infant-sounds__b6": {
    word: "have",
    why: "“They have never heard”: “they” takes “have”, not “has”.",
  },
  "set-infant-sounds__b7": {
    word: "heard",
    why: "“Have never heard”: after “have”, hear becomes heard.",
  },
  "set-infant-sounds__b8": {
    word: "ability",
    why: "“This ability” names what the infants can do, so it needs a noun.",
  },
  "set-infant-sounds__b9": {
    word: "narrows",
    why: "“This ability narrows”: one ability, so the verb ends in -s.",
  },
  "set-infant-sounds__b10": {
    word: "they",
    why: "“As they hear one language”: “they” means the infants.",
  },
  "set-keeping-food__b1": {
    word: "method",
    why: "“One method” is one of the “ways to keep food” in the first sentence.",
  },
  "set-keeping-food__b2": {
    word: "drying",
    why: "“One method was drying” names the activity, so dry takes -ing.",
  },
  "set-keeping-food__b3": {
    word: "removes",
    why: "“Drying, which removes”: “which” stands for one activity, so the verb ends in -s.",
  },
  "set-keeping-food__b4": {
    word: "moisture",
    why: "“Removes the moisture” needs a noun: the water inside the food.",
  },
  "set-keeping-food__b5": {
    word: "bacteria",
    why: "“Bacteria need” names the tiny living things that spoil food.",
  },
  "set-keeping-food__b6": {
    word: "to",
    why: "“Need to grow”: “to” joins “need” to the next verb.",
  },
  "set-keeping-food__b7": {
    word: "Salt",
    why: "“Salt works … because it draws liquid out” names the second way to keep food.",
  },
  "set-keeping-food__b8": {
    word: "in",
    why: "“In a similar way” is a fixed phrase that means “similarly”.",
  },
  "set-keeping-food__b9": {
    word: "way",
    why: "“In a similar way” compares salt with drying.",
  },
  "set-keeping-food__b10": {
    word: "it",
    why: "“Because it draws liquid out”: “it” stands for salt.",
  },
  "set-salt__b1": {
    word: "communities",
    why: "“Coastal communities boiled water” needs the people who lived there. There is no “a”, so the word is plural.",
  },
  "set-salt__b2": {
    word: "water",
    why: "“Boiled water in clay pots” names the liquid they heated.",
  },
  "set-salt__b3": {
    word: "clay",
    why: "“Clay pots” tells you what the pots were made of.",
  },
  "set-salt__b4": {
    word: "and",
    why: "“Boiled water … and gathered the salt” joins two steps in the same job.",
  },
  "set-salt__b5": {
    word: "the",
    why: "“Gathered the salt” means the salt left behind in those pots.",
  },
  "set-salt__b6": {
    word: "Despite",
    why: "“Despite its simple nature” prepares you for a surprise: the practice had big results.",
  },
  "set-salt__b7": {
    word: "simple",
    why: "“Its simple nature” describes “nature”, so it needs an adjective.",
  },
  "set-salt__b8": {
    word: "the",
    why: "“The practice” points back to boiling water for salt.",
  },
  "set-salt__b9": {
    word: "laid",
    why: "“The practice laid useful groundwork” is a past event; lay becomes laid.",
  },
  "set-salt__b10": {
    word: "groundwork",
    why: "“Laid useful groundwork for” names the early work that later trade was built on.",
  },
  "set-rope-bridges__b1": {
    word: "communities",
    why: "“Local communities twisted the grass” needs more than one group of people.",
  },
  "set-rope-bridges__b2": {
    word: "the",
    why: "“Twisted the grass” means the grass named in the first sentence.",
  },
  "set-rope-bridges__b3": {
    word: "into",
    why: "“Twisted the grass into strong ropes” shows one thing changing to another.",
  },
  "set-rope-bridges__b4": {
    word: "ropes",
    why: "“Strong ropes” are what you get when you twist grass together, and there were many of them.",
  },
  "set-rope-bridges__b5": {
    word: "each",
    why: "“Each family provided a share” counts the families one at a time.",
  },
  "set-rope-bridges__b6": {
    word: "provided",
    why: "“Each family provided a share” is a past action, like “twisted”, so it ends in -ed.",
  },
  "set-rope-bridges__b7": {
    word: "Because",
    why: "“Because the materials became weak” gives the reason for the rebuilding.",
  },
  "set-rope-bridges__b8": {
    word: "materials",
    why: "“The materials became weak” refers to the grass ropes; the word is plural.",
  },
  "set-rope-bridges__b9": {
    word: "weak",
    why: "“Became weak quickly” explains why the bridges had to be rebuilt.",
  },
  "set-rope-bridges__b10": {
    word: "people",
    why: "“People rebuilt the bridges” tells you who did the work.",
  },
  "set-runners__b1": {
    word: "communities",
    why: "“Nearby communities provided food” names the groups of people beside the road.",
  },
  "set-runners__b2": {
    word: "food",
    why: "“Food and shelter” are the two things a tired runner needs.",
  },
  "set-runners__b3": {
    word: "shelter",
    why: "“Food and shelter” pairs something to eat with a place to rest.",
  },
  "set-runners__b4": {
    word: "every",
    why: "“Every runner who crossed” means all of them, one at a time.",
  },
  "set-runners__b5": {
    word: "who",
    why: "“Runner who crossed the region” tells you which runner; “who” is for people.",
  },
  "set-runners__b6": {
    word: "the",
    why: "“Crossed the region” means the area where these communities lived.",
  },
  "set-runners__b7": {
    word: "Because",
    why: "“Because one person covered only a short distance” explains how the system stayed fast.",
  },
  "set-runners__b8": {
    word: "person",
    why: "“One person covered only a short distance” is about a single runner.",
  },
  "set-runners__b9": {
    word: "only",
    why: "“Only a short distance” shows that each runner’s part was small.",
  },
  "set-runners__b10": {
    word: "distance",
    why: "“A short distance” is how far each person ran, so it needs a noun.",
  },
  "set-mosaics__b1": {
    word: "and",
    why: "“Dark and pale materials” joins two opposite kinds of color.",
  },
  "set-mosaics__b2": {
    word: "materials",
    why: "“Pale materials suggest” needs a plural noun for the stone and glass pieces.",
  },
  "set-mosaics__b3": {
    word: "shadows",
    why: "“Dark … materials suggest shadows” names what dark areas look like in a picture.",
  },
  "set-mosaics__b4": {
    word: "depth",
    why: "“Shadows or depth” needs a second noun: how far back something seems to go.",
  },
  "set-mosaics__b5": {
    word: "various",
    why: "“Various shades” means many different ones, so it needs an adjective.",
  },
  "set-mosaics__b6": {
    word: "convey",
    why: "“Bright shades convey a lively mood” needs the action the colors do: they communicate it.",
  },
  "set-mosaics__b7": {
    word: "mood",
    why: "“A lively mood” is the feeling that a picture gives.",
  },
  "set-mosaics__b8": {
    word: "often",
    why: "“Glass often reflects light” tells you how frequently it happens.",
  },
  "set-mosaics__b9": {
    word: "light",
    why: "“Reflects light” is the clue: this is what makes the image shimmer.",
  },
  "set-mosaics__b10": {
    word: "the",
    why: "“The image can seem to shimmer” means the mosaic picture itself.",
  },
  "set-quilts__b1": {
    word: "allows",
    why: "“Quilting allows people”: quilting is one activity, so the verb ends in -s.",
  },
  "set-quilts__b2": {
    word: "to",
    why: "“Allows people to create”: “allow someone” is followed by “to”.",
  },
  "set-quilts__b3": {
    word: "something",
    why: "“Create something both useful and personal” leaves the exact object open.",
  },
  "set-quilts__b4": {
    word: "useful",
    why: "“Both useful and personal” describes the quilt; use becomes useful.",
  },
  "set-quilts__b5": {
    word: "personal",
    why: "“Useful and personal” needs two adjectives; person becomes personal.",
  },
  "set-quilts__b6": {
    word: "pieces",
    why: "“Small pieces cut from old clothing” are the bits of cloth in the quilt.",
  },
  "set-quilts__b7": {
    word: "from",
    why: "“Cut from old clothing” tells you where the pieces started.",
  },
  "set-quilts__b8": {
    word: "clothing",
    why: "“Old clothing” means shirts, dresses and other things people wore.",
  },
  "set-quilts__b9": {
    word: "represent",
    why: "“Pieces … can represent moments” means they stand for those memories.",
  },
  "set-quilts__b10": {
    word: "from",
    why: "“Moments from family life” tells you where the moments belong.",
  },
  "set-choirs__b1": {
    word: "performances",
    why: "“Shared performances can create” names the events where people sing together.",
  },
  "set-choirs__b2": {
    word: "create",
    why: "“Can create deep emotional responses”: after “can”, the verb stays plain.",
  },
  "set-choirs__b3": {
    word: "emotional",
    why: "“Deep emotional responses” describes the feelings, so it needs an adjective.",
  },
  "set-choirs__b4": {
    word: "among",
    why: "“Responses among people” means shared between many of them.",
  },
  "set-choirs__b5": {
    word: "who",
    why: "“People who have never met” tells you which people.",
  },
  "set-choirs__b6": {
    word: "never",
    why: "“Who have never met” matches “strangers” in the last sentence.",
  },
  "set-choirs__b7": {
    word: "Each",
    why: "“Each singer listens”: “each” is followed by one singer.",
  },
  "set-choirs__b8": {
    word: "listens",
    why: "“Each singer listens to the group”: one singer, so the verb ends in -s.",
  },
  "set-choirs__b9": {
    word: "the",
    why: "“Listens to the group” means the people singing together.",
  },
  "set-choirs__b10": {
    word: "and",
    why: "“Listens to the group and adjusts” joins two things the singer does.",
  },
  "set-hermit-crabs__b1": {
    word: "species",
    why: "“Most species depend” means most kinds of hermit crab; the word looks the same in the plural.",
  },
  "set-hermit-crabs__b2": {
    word: "on",
    why: "“Depend on empty shells” is a fixed pair: depend on.",
  },
  "set-hermit-crabs__b3": {
    word: "shells",
    why: "“Empty shells” are the homes the crabs borrow, as “its old shell” shows later.",
  },
  "set-hermit-crabs__b4": {
    word: "shelter",
    why: "“Shells for shelter” means a safe place to live.",
  },
  "set-hermit-crabs__b5": {
    word: "survival",
    why: "“Shelter and survival” pairs two nouns; survive becomes survival.",
  },
  "set-hermit-crabs__b6": {
    word: "resources",
    why: "“When resources are scarce” means the things crabs need, such as shells.",
  },
  "set-hermit-crabs__b7": {
    word: "scarce",
    why: "“When resources are scarce, crabs … compete” tells you there are not enough.",
  },
  "set-hermit-crabs__b8": {
    word: "often",
    why: "“Crabs often compete” tells you how frequently they do it.",
  },
  "set-hermit-crabs__b9": {
    word: "with",
    why: "“Compete with each other” is the fixed pattern: compete with.",
  },
  "set-hermit-crabs__b10": {
    word: "other",
    why: "“With each other” means crab against crab.",
  },
  "set-owls__b1": {
    word: "special",
    why: "“Several special features” describes what makes owls different.",
  },
  "set-owls__b2": {
    word: "help",
    why: "“Several … features help them”: the subject is plural, so the verb has no -s.",
  },
  "set-owls__b3": {
    word: "find",
    why: "“Help them find food”: after “help them”, the verb stays plain.",
  },
  "set-owls__b4": {
    word: "without",
    why: "“Find food without being heard” tells you what does not happen.",
  },
  "set-owls__b5": {
    word: "heard",
    why: "“Without being heard” is about silence; hear becomes heard.",
  },
  "set-owls__b6": {
    word: "feathers",
    why: "“Soft feathers reduce the sound” names what covers an owl’s wings.",
  },
  "set-owls__b7": {
    word: "the",
    why: "“Reduce the sound of their wings” points to one particular sound.",
  },
  "set-owls__b8": {
    word: "of",
    why: "“The sound of their wings” links the sound to what makes it.",
  },
  "set-owls__b9": {
    word: "wings",
    why: "“The sound of their wings” names the parts that move when owls fly.",
  },
  "set-owls__b10": {
    word: "sensitive",
    why: "“Sensitive ears pick up the slightest movement” means ears that notice very small sounds.",
  },
  "set-beavers__b1": {
    word: "dams",
    why: "“Their dams block small streams” names the walls that beavers build.",
  },
  "set-beavers__b2": {
    word: "small",
    why: "“Small streams” are narrow enough for a beaver’s dam to block.",
  },
  "set-beavers__b3": {
    word: "and",
    why: "“Block small streams, and the water” joins two parts of the process.",
  },
  "set-beavers__b4": {
    word: "water",
    why: "“The water behind each dam” is what the stream leaves there.",
  },
  "set-beavers__b5": {
    word: "each",
    why: "“Behind each dam” looks at one dam at a time.",
  },
  "set-beavers__b6": {
    word: "creates",
    why: "“The water … creates a shallow lake”: “water” takes a verb with -s.",
  },
  "set-beavers__b7": {
    word: "lake",
    why: "“A shallow lake” is what forms when water collects behind a dam.",
  },
  "set-beavers__b8": {
    word: "species",
    why: "“Many species benefit” means many kinds of animals, such as fish and frogs.",
  },
  "set-beavers__b9": {
    word: "from",
    why: "“Benefit from this habitat” is a fixed pair: benefit from.",
  },
  "set-beavers__b10": {
    word: "habitat",
    why: "“This habitat, including fish, frogs and birds” means the place where they live.",
  },
  "set-geysers__b1": {
    word: "underneath",
    why: "“Far underneath the surface” means deep below the ground.",
  },
  "set-geysers__b2": {
    word: "surface",
    why: "“Underneath the surface” names the top layer of the ground.",
  },
  "set-geysers__b3": {
    word: "rocks",
    why: "“Hot rocks keep heating trapped water” names the source of the heat, and “keep” shows it is plural.",
  },
  "set-geysers__b4": {
    word: "heating",
    why: "“Keep heating”: after “keep”, the verb takes -ing.",
  },
  "set-geysers__b5": {
    word: "water",
    why: "“Heating trapped water” names what later bursts out as water and steam.",
  },
  "set-geysers__b6": {
    word: "slowly",
    why: "“Pressure slowly builds” tells you how it builds, so it ends in -ly.",
  },
  "set-geysers__b7": {
    word: "up",
    why: "“Pressure … builds up” means it grows bit by bit.",
  },
  "set-geysers__b8": {
    word: "the",
    why: "“Until the system releases” means the whole geyser: the heat, water and channels.",
  },
  "set-geysers__b9": {
    word: "releases",
    why: "“The system releases its energy”: one system, so the verb ends in -s.",
  },
  "set-geysers__b10": {
    word: "energy",
    why: "“Releases its energy in a sudden burst” is the power stored as pressure.",
  },
  "set-fog__b1": {
    word: "the",
    why: "“When the temperature falls” needs “the” before one particular thing we all know.",
  },
  "set-fog__b2": {
    word: "falls",
    why: "“The temperature falls at night” means it goes down, and it takes -s.",
  },
  "set-fog__b3": {
    word: "night",
    why: "“At night” is when the ground cools; the last sentence moves on to the morning.",
  },
  "set-fog__b4": {
    word: "in",
    why: "“Moisture in the air” tells you where the moisture is.",
  },
  "set-fog__b5": {
    word: "air",
    why: "“Moisture in the air” is what surrounds us and holds the water.",
  },
  "set-fog__b6": {
    word: "into",
    why: "“Turns into tiny drops” shows a change from one form to another.",
  },
  "set-fog__b7": {
    word: "drops",
    why: "“Tiny drops” are what a cloud or fog is made of.",
  },
  "set-fog__b8": {
    word: "often",
    why: "“Fog often fills valleys” tells you how frequently it happens.",
  },
  "set-fog__b9": {
    word: "valleys",
    why: "“Fills valleys first because cold air sinks to low ground”: valleys are that low ground.",
  },
  "set-fog__b10": {
    word: "because",
    why: "“Because cold air sinks” gives the reason.",
  },
  "set-dunes__b1": {
    word: "wind",
    why: "“As wind loses energy” names what carries sand through the air.",
  },
  "set-dunes__b2": {
    word: "energy",
    why: "“Wind loses energy” means it becomes weaker.",
  },
  "set-dunes__b3": {
    word: "leaves",
    why: "“It leaves behind its sand”: one wind, so the verb ends in -s.",
  },
  "set-dunes__b4": {
    word: "its",
    why: "“Its sand” means the sand the wind was carrying.",
  },
  "set-dunes__b5": {
    word: "and",
    why: "“Sand and dust” joins two things the wind drops.",
  },
  "set-dunes__b6": {
    word: "Dry",
    why: "“Dry grains fall” describes sand with no water to hold it together.",
  },
  "set-dunes__b7": {
    word: "fall",
    why: "“Dry grains fall down”: the subject is plural, so the verb has no -s.",
  },
  "set-dunes__b8": {
    word: "the",
    why: "“Down the steep side” means one particular part of the dune.",
  },
  "set-dunes__b9": {
    word: "side",
    why: "“The steep side” is one face of the dune.",
  },
  "set-dunes__b10": {
    word: "the",
    why: "“The whole dune slowly moves” means all of it, not only a few grains.",
  },
  "set-smell__b1": {
    word: "cells",
    why: "“Special cells in the nose” are the tiny living parts that notice smells.",
  },
  "set-smell__b2": {
    word: "the",
    why: "“In the nose” uses “the” for a part of the body.",
  },
  "set-smell__b3": {
    word: "transmit",
    why: "“Cells … transmit signals to the brain” is the usual phrase for nerve cells passing on messages.",
  },
  "set-smell__b4": {
    word: "to",
    why: "“Send signals to the brain” shows where the signals go.",
  },
  "set-smell__b5": {
    word: "brain",
    why: "“Signals to the brain” names the part of the body that handles memory.",
  },
  "set-smell__b6": {
    word: "impulses",
    why: "“These impulses” is another name for the signals in the sentence before.",
  },
  "set-smell__b7": {
    word: "systems",
    why: "“Reach systems that support memory” means groups of parts that work together.",
  },
  "set-smell__b8": {
    word: "support",
    why: "“Systems that support memory” tells you what they do; “systems” is plural.",
  },
  "set-smell__b9": {
    word: "and",
    why: "“Memory and emotional processing” joins two jobs of the brain.",
  },
  "set-smell__b10": {
    word: "processing",
    why: "“Emotional processing” needs a noun: the way the brain handles feelings.",
  },
  "set-balance__b1": {
    word: "brain",
    why: "“The brain receives information” names the part of the body that is in control.",
  },
  "set-balance__b2": {
    word: "information",
    why: "“Receives information from your eyes” names what the eyes send; inform becomes information.",
  },
  "set-balance__b3": {
    word: "your",
    why: "“Your eyes, muscles and inner ears” are parts of the reader’s own body.",
  },
  "set-balance__b4": {
    word: "muscles",
    why: "“Eyes, muscles and inner ears” is a list of plural body parts.",
  },
  "set-balance__b5": {
    word: "inner",
    why: "“Inner ears” are the parts deep inside your head.",
  },
  "set-balance__b6": {
    word: "When",
    why: "“When the body begins to lean” tells you the moment that starts the reaction.",
  },
  "set-balance__b7": {
    word: "body",
    why: "“The body begins to lean” means the whole of you, not one part.",
  },
  "set-balance__b8": {
    word: "to",
    why: "“Begins to lean”: “to” joins “begins” and the next verb.",
  },
  "set-balance__b9": {
    word: "it",
    why: "“It quickly adjusts” uses “it” for the brain.",
  },
  "set-balance__b10": {
    word: "adjusts",
    why: "“It quickly adjusts the position”: “it” takes a verb with -s.",
  },
  "set-habits__b1": {
    word: "people",
    why: "“When people repeat the same activity” tells you who forms the habit.",
  },
  "set-habits__b2": {
    word: "the",
    why: "“The same activity”: “same” almost always follows “the”.",
  },
  "set-habits__b3": {
    word: "activity",
    why: "“Repeat the same activity” needs a noun for the thing people do.",
  },
  "set-habits__b4": {
    word: "times",
    why: "“Many times”: “many” takes a plural noun.",
  },
  "set-habits__b5": {
    word: "brain",
    why: "“The brain needs less effort” names the part of you that controls actions.",
  },
  "set-habits__b6": {
    word: "less",
    why: "“Needs less effort” explains why a habit takes little thought.",
  },
  "set-habits__b7": {
    word: "to",
    why: "“Effort to control it” tells you what the effort is for.",
  },
  "set-habits__b8": {
    word: "it",
    why: "“To control it” uses “it” for the activity.",
  },
  "set-habits__b9": {
    word: "skills",
    why: "“New skills can become automatic” names things you learn to do, more than one.",
  },
  "set-habits__b10": {
    word: "become",
    why: "“Can become automatic”: after “can”, the verb stays plain.",
  },
  "set-thought-experiments__b1": {
    word: "approach",
    why: "“This approach” means testing an idea with an imagined situation.",
  },
  "set-thought-experiments__b2": {
    word: "involves",
    why: "“This approach often involves”: one approach, so the verb ends in -s.",
  },
  "set-thought-experiments__b3": {
    word: "reasoning",
    why: "“Careful reasoning” needs a noun after the adjective “careful”.",
  },
  "set-thought-experiments__b4": {
    word: "than",
    why: "“Rather than direct observations” is a fixed pair: rather than.",
  },
  "set-thought-experiments__b5": {
    word: "observations",
    why: "“Direct observations” are things you see for yourself, the opposite of imagining.",
  },
  "set-thought-experiments__b6": {
    word: "develop",
    why: "“People develop clear arguments” needs the action that people do.",
  },
  "set-thought-experiments__b7": {
    word: "arguments",
    why: "“Develop clear arguments” names the reasons people build.",
  },
  "set-thought-experiments__b8": {
    word: "identify",
    why: "“Develop … and identify” pairs two verbs with the same subject.",
  },
  "set-thought-experiments__b9": {
    word: "principles",
    why: "“Identify the principles behind each conclusion” means the basic ideas under it.",
  },
  "set-thought-experiments__b10": {
    word: "their",
    why: "“Behind their conclusions” means the conclusions that these people reach.",
  },
  "set-fairness__b1": {
    word: "approach",
    why: "“One approach gives everyone the same share” means one way of being fair.",
  },
  "set-fairness__b2": {
    word: "everyone",
    why: "“Gives everyone the same share” means all the people.",
  },
  "set-fairness__b3": {
    word: "same",
    why: "“The same share” means nobody gets more than anyone else.",
  },
  "set-fairness__b4": {
    word: "Another",
    why: "“Another approach” introduces a second way after “one approach”.",
  },
  "set-fairness__b5": {
    word: "considers",
    why: "“Another approach considers”: one approach, so the verb ends in -s.",
  },
  "set-fairness__b6": {
    word: "each",
    why: "“What each person needs” looks at people one at a time.",
  },
  "set-fairness__b7": {
    word: "needs",
    why: "“Each person needs”: “each person” takes a verb with -s.",
  },
  "set-fairness__b8": {
    word: "methods",
    why: "“Both methods” means the two approaches; “both” takes a plural noun.",
  },
  "set-fairness__b9": {
    word: "careful",
    why: "“Careful reasoning” describes the thinking, so it needs an adjective.",
  },
  "set-fairness__b10": {
    word: "about",
    why: "“Reasoning about real situations” tells you the subject of the thinking.",
  },
  "set-definitions__b1": {
    word: "thinking",
    why: "“Careful thinking involves” needs a noun as the subject.",
  },
  "set-definitions__b2": {
    word: "asking",
    why: "“Involves asking”: after “involves”, the verb takes -ing.",
  },
  "set-definitions__b3": {
    word: "each",
    why: "“What each word really means”: “each” goes with one word.",
  },
  "set-definitions__b4": {
    word: "really",
    why: "“Really means” tells you the true meaning, so it ends in -ly.",
  },
  "set-definitions__b5": {
    word: "Without",
    why: "“Without a clear definition, people may” shows what happens when it is missing.",
  },
  "set-definitions__b6": {
    word: "definition",
    why: "“A clear definition” is a statement of what a word means.",
  },
  "set-definitions__b7": {
    word: "may",
    why: "“People may develop arguments” says that it is possible, not certain.",
  },
  "set-definitions__b8": {
    word: "arguments",
    why: "“Develop arguments about separate questions” names what people build when they disagree.",
  },
  "set-definitions__b9": {
    word: "separate",
    why: "“Separate questions” means the two sides are not discussing the same thing.",
  },
  "set-definitions__b10": {
    word: "and",
    why: "“Develop arguments … and never notice” joins two things people may do.",
  },
  "set-plastic__b1": {
    word: "sensors",
    why: "“Modern sensors sort bottles” names the machines that detect each material.",
  },
  "set-plastic__b2": {
    word: "bottles",
    why: "“Sort bottles quickly” names a common plastic item, more than one.",
  },
  "set-plastic__b3": {
    word: "before",
    why: "“Before they are melted” puts the sorting first.",
  },
  "set-plastic__b4": {
    word: "are",
    why: "“They are melted”: “they” takes “are”.",
  },
  "set-plastic__b5": {
    word: "making",
    why: "“Making clean plastics more available” shows the result, so make takes -ing.",
  },
  "set-plastic__b6": {
    word: "plastics",
    why: "“Clean plastics” means several kinds of the material.",
  },
  "set-plastic__b7": {
    word: "available",
    why: "“More available” means easier to get.",
  },
  "set-plastic__b8": {
    word: "technology",
    why: "“This technology” means the sorting machines just described.",
  },
  "set-plastic__b9": {
    word: "limit",
    why: "“Can limit harm” means keep the damage small.",
  },
  "set-plastic__b10": {
    word: "to",
    why: "“Harm to rivers and oceans” shows what could be damaged.",
  },
  "set-headphones__b1": {
    word: "sensors",
    why: "“Tiny sensors collect sound” names the small parts that detect noise.",
  },
  "set-headphones__b2": {
    word: "sound",
    why: "“Collect sound from the outside” names what a headphone deals with.",
  },
  "set-headphones__b3": {
    word: "the",
    why: "“From the outside” means beyond the headphones.",
  },
  "set-headphones__b4": {
    word: "before",
    why: "“Before it reaches your ears” tells you that the device acts first.",
  },
  "set-headphones__b5": {
    word: "reaches",
    why: "“It reaches your ears”: “it” stands for the sound, so the verb ends in -s.",
  },
  "set-headphones__b6": {
    word: "ears",
    why: "“Reaches your ears” names the parts of the body that hear.",
  },
  "set-headphones__b7": {
    word: "device",
    why: "“The device” is another name for the headphones.",
  },
  "set-headphones__b8": {
    word: "produces",
    why: "“The device then produces”: one device, so the verb ends in -s.",
  },
  "set-headphones__b9": {
    word: "waves",
    why: "“Opposite waves” are the movements of sound that cancel the noise.",
  },
  "set-headphones__b10": {
    word: "limit",
    why: "“To limit the noise” gives the purpose: less noise.",
  },
  "set-containers__b1": {
    word: "work",
    why: "“This work was slow” points back to loading goods one piece at a time.",
  },
  "set-containers__b2": {
    word: "slow",
    why: "“This work was slow” follows from moving one piece at a time.",
  },
  "set-containers__b3": {
    word: "often",
    why: "“Often damaged” tells you how frequently it happened.",
  },
  "set-containers__b4": {
    word: "the",
    why: "“Damaged the cargo” means the particular goods on the ship.",
  },
  "set-containers__b5": {
    word: "Eventually",
    why: "“Eventually, strong metal boxes” tells you that the change came much later.",
  },
  "set-containers__b6": {
    word: "metal",
    why: "“Strong metal boxes” tells you what the boxes were made of.",
  },
  "set-containers__b7": {
    word: "allowed",
    why: "“Boxes allowed crews” is a past event, like “was”, so it ends in -ed.",
  },
  "set-containers__b8": {
    word: "to",
    why: "“Allowed crews to move”: “allow someone” is followed by “to”.",
  },
  "set-containers__b9": {
    word: "goods",
    why: "“Move goods directly” uses the same word as the first sentence for things that are traded.",
  },
  "set-containers__b10": {
    word: "from",
    why: "“From ships to trucks” is a pair: from one place to another.",
  },
  "set-libraries__b1": {
    word: "encourage",
    why: "“They encourage adult literacy”: “they” takes a plain verb.",
  },
  "set-libraries__b2": {
    word: "literacy",
    why: "“Adult literacy” needs a noun: the ability to read and write.",
  },
  "set-libraries__b3": {
    word: "make",
    why: "“Encourage … and make” pairs two plain verbs.",
  },
  "set-libraries__b4": {
    word: "resources",
    why: "“Job resources” are the useful things that help people look for work.",
  },
  "set-libraries__b5": {
    word: "to",
    why: "“Easier to find” joins the adjective and the verb.",
  },
  "set-libraries__b6": {
    word: "Individuals",
    why: "“Individuals also exchange ideas” means single people, more than one.",
  },
  "set-libraries__b7": {
    word: "exchange",
    why: "“Exchange ideas” means give some and receive some.",
  },
  "set-libraries__b8": {
    word: "and",
    why: "“Exchange ideas and build” joins two things that people do.",
  },
  "set-libraries__b9": {
    word: "social",
    why: "“Social ties” describes the links between people.",
  },
  "set-libraries__b10": {
    word: "with",
    why: "“Ties with others” is the fixed pattern: ties with someone.",
  },
  "set-markets__b1": {
    word: "offer",
    why: "“Farmers offer fresh food” needs the action that farmers do.",
  },
  "set-markets__b2": {
    word: "food",
    why: "“Fresh food” is what farmers bring to a market.",
  },
  "set-markets__b3": {
    word: "to",
    why: "“Offer fresh food directly to people” shows who receives it.",
  },
  "set-markets__b4": {
    word: "from",
    why: "“People from nearby communities” tells you where they live.",
  },
  "set-markets__b5": {
    word: "communities",
    why: "“Nearby communities” means the towns and villages around the market.",
  },
  "set-markets__b6": {
    word: "meet",
    why: "“Visitors meet friends” is what people do when they see each other there.",
  },
  "set-markets__b7": {
    word: "exchange",
    why: "“Meet friends, exchange ideas” means that they share thoughts.",
  },
  "set-markets__b8": {
    word: "and",
    why: "“Exchange ideas and support” puts “and” before the last item in the list.",
  },
  "set-markets__b9": {
    word: "local",
    why: "“Local businesses” are the ones close to home, as “without traveling far” suggests.",
  },
  "set-markets__b10": {
    word: "without",
    why: "“Without traveling far” tells you what visitors don’t have to do.",
  },
  "set-insurance__b1": {
    word: "member",
    why: "“Each member” is one of the people sharing the cost.",
  },
  "set-insurance__b2": {
    word: "pays",
    why: "“Each member regularly pays”: “each” takes a verb with -s.",
  },
  "set-insurance__b3": {
    word: "amount",
    why: "“A small amount” means a small sum of money.",
  },
  "set-insurance__b4": {
    word: "the",
    why: "“The money” means the payments from all the members.",
  },
  "set-insurance__b5": {
    word: "protects",
    why: "“The money protects”: “money” takes a verb with -s.",
  },
  "set-insurance__b6": {
    word: "who",
    why: "“Those who suffer a loss” tells you which people.",
  },
  "set-insurance__b7": {
    word: "loss",
    why: "“Suffer a loss” needs a noun; lose becomes loss.",
  },
  "set-insurance__b8": {
    word: "individuals",
    why: "“Both individuals and businesses” names single people as one of the two groups.",
  },
  "set-insurance__b9": {
    word: "businesses",
    why: "“Individuals and businesses” names companies as the other group.",
  },
  "set-insurance__b10": {
    word: "take",
    why: "“Can take risks” is the usual pair: take a risk.",
  },
};

export function explainPracticeBlank(blank: Blank): string {
  const entry = explanations[blank.id];
  return entry?.word === blank.fullWord
    ? entry.why
    : `The complete word is ${blank.fullWord}.`;
}
