import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { ProgressPreview } from "./progress-preview";
import { FREE_PASSAGE_LIMIT, MONTHLY_PRICE_USD } from "../lib/product-config";
import { InlineBlank } from "./inline-blank";
import "../practice.css";
import "./landing-page.css";

const practiceCopy = "Do a full passage";

function PracticeLink({ className = "" }: { className?: string }) {
  return (
    <Link className={`learner-button ${className}`.trim()} href="/practice">
      {practiceCopy} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

function SeenDots({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`landing-seen ${compact ? "is-compact" : ""}`}>
      <span aria-hidden="true">
        <i />
        <i />
      </span>
      <small>Pattern threshold reached</small>
    </div>
  );
}

// The hero demo blank. Learners often write the base verb ("emit", "emits")
// where the sentence needs a past participle, or forget to double the t.
const DEMO_PREFIX = "emi";
const DEMO_ANSWER = "tted";
const DEMO_WORD = DEMO_PREFIX + DEMO_ANSWER;
const DEMO_WHY =
  "The light is given off by stars, so this sentence needs a past participle.";
const DEMO_FAMILY = [
  ["emit", "emission", "emitted"],
  ["admit", "admission", "admitted"],
] as const;

function MarkedSentence() {
  return (
    <p className="landing-demo-sentence">
      This hidden system increases the{" "}
      <span className="landing-mistake">
        <del>resilient</del> <ins>resilience</ins>
      </span>{" "}
      of an ecosystem and may help it recover after drought.
    </p>
  );
}

function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const current = row[j];
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        previous + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      previous = current;
    }
  }
  return row[b.length];
}

// Same word family, wrong part of speech → Word form. Close but not a word →
// Spelling (the §5 rule allows 2 edits when 5+ letters are missing). Anything
// else gets the answer without a label, so the demo never claims a diagnosis
// it can't support.
const wordFormEndings = new Set(["t", "ts", "tter", "tting"]);

type TryResult = "correct" | "form" | "spelling" | "other";

function classifyDemo(typed: string): TryResult {
  if (typed === DEMO_ANSWER) return "correct";
  if (wordFormEndings.has(typed)) return "form";
  if (editDistance(typed, DEMO_ANSWER) <= (DEMO_ANSWER.length >= 5 ? 2 : 1))
    return "spelling";
  return "other";
}

const demoCards: Record<
  "form" | "spelling",
  { first: string; second: string; copy: string }
> = {
  form: {
    first: "Word",
    second: "form",
    copy: "Right word family, wrong job in the sentence.",
  },
  spelling: {
    first: "",
    second: "Spelling",
    copy: "You found the word. A letter or two is off.",
  },
};

function TryOneWord() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<TryResult | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // On computers (mouse or trackpad), put the cursor in the blank on load so
  // visitors can type straight away. Skipped on touch screens, where it would
  // pop the keyboard up, and when the page opens at an anchor further down.
  useEffect(() => {
    if (window.location.hash) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  function check(event: FormEvent) {
    event.preventDefault();
    const typed = value.trim().toLowerCase();
    if (!typed) {
      inputRef.current?.focus();
      return;
    }
    setResult(classifyDemo(typed));
  }

  function reset() {
    setValue("");
    setResult(null);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  const typed = value.trim().toLowerCase();
  const card =
    result === "form" || result === "spelling" ? demoCards[result] : null;

  return (
    <aside
      className="landing-hero-preview landing-try"
      aria-label="Try one word"
    >
      <div className="landing-preview-bar">
        <span>Try one word</span>
        <span>Astronomy · harder than it looks</span>
      </div>
      <form className="landing-try-form" onSubmit={check}>
        <p className="landing-try-sentence">
          By analyzing the light{" "}
          {result === null ? (
            <span className="landing-try-word">
              <InlineBlank
                id="demo"
                prefix={DEMO_PREFIX}
                length={DEMO_ANSWER.length}
                value={value}
                disabled={false}
                inputRef={(node) => {
                  inputRef.current = node;
                }}
                onChange={(next) => setValue(next)}
                onNext={() => inputRef.current?.form?.requestSubmit()}
                onPrevious={() => {}}
              />
            </span>
          ) : result === "correct" ? (
            <span className="landing-try-correct">{DEMO_WORD}</span>
          ) : (
            <span className="landing-mistake">
              <del>
                {DEMO_PREFIX}
                {typed}
              </del>{" "}
              <ins>{DEMO_WORD}</ins>
            </span>
          )}{" "}
          from celestial bodies like stars, astronomers can infer their
          distance from Earth.
        </p>
        {result === null && (
          <div className="landing-try-actions">
            <small>A TOEFL-style blank · {DEMO_ANSWER.length} letters</small>
            <button type="submit" className="learner-button">
              Check
            </button>
          </div>
        )}
      </form>

      {result !== null && (
        <div
          className="landing-preview-card landing-try-result"
          aria-live="polite"
        >
          {card ? (
            <>
              <span className="learner-pattern-badge is-possible">
                Possible pattern
              </span>
              <h2>
                {card.first && `${card.first} `}
                <mark>{card.second}</mark>
              </h2>
              <p>{card.copy}</p>
            </>
          ) : (
            <h2 className="landing-try-heading">
              {result === "correct" ? "✓ Correct" : "Not quite"}
            </h2>
          )}
          <section className="landing-try-block">
            <h3>Why {DEMO_WORD}?</h3>
            <p>{DEMO_WHY}</p>
            <p className="landing-try-shift">
              the light that is <u>{DEMO_WORD}</u> → the light {DEMO_WORD}
            </p>
          </section>
          <section className="landing-try-block">
            <h3 className="landing-try-kicker">Word family</h3>
            <table className="landing-try-family">
              <thead>
                <tr>
                  <th>Verb</th>
                  <th>Noun</th>
                  <th>Past participle</th>
                </tr>
              </thead>
              <tbody>
                {DEMO_FAMILY.map(([verb, noun, participle]) => (
                  <tr key={verb}>
                    <td>{verb}</td>
                    <td>{noun}</td>
                    <td>
                      {participle === DEMO_WORD ? (
                        <mark>
                          {participle} <span aria-hidden="true">✓</span>
                        </mark>
                      ) : (
                        participle
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section className="landing-try-block">
            <h3>Spelling tip</h3>
            <p className="landing-try-shift">
              emit → emi<b>tt</b>ed
            </p>
            <p>For emit, double the t before adding -ed.</p>
          </section>
          <div className="landing-try-next">
            <button
              type="button"
              className="learner-button retry"
              onClick={reset}
            >
              <RotateCcw size={15} aria-hidden="true" /> Try again
            </button>
            <Link href="/practice" className="landing-try-link">
              Do a full passage →
            </Link>
          </div>
          <small className="landing-try-note">
            Repeated misses become a pattern to practise with five focused
            sentences.
          </small>
        </div>
      )}
    </aside>
  );
}

function DiagnosisPreview({ compact = false }: { compact?: boolean }) {
  if (compact) return <TryOneWord />;

  return (
    <div className="landing-diagnosis-demo">
      <div className="landing-demo-passage">
        <p className="landing-demo-label">Marked passage · seeded practice</p>
        <MarkedSentence />
        <div className="landing-why">
          <span>Why</span>
          <p>“Increases the” needs a noun here: resilience.</p>
        </div>
      </div>

      <section
        className="learner-pattern landing-pattern-card"
        aria-label="Example Word form pattern card"
      >
        <div className="learner-pattern-copy">
          <span className="learner-pattern-badge">Pattern</span>
          <h2>
            Word <mark>form</mark>
          </h2>
          <p>Right word family, wrong job in the sentence.</p>
          <p className="pattern-evidence">
            Pattern rule · 2 similar misses in recent passages
          </p>
          <div className="landing-drill-preview">
            <span>First drill sentence</span>
            <p>
              The finding was highly{" "}
              <span className="landing-nowrap">
                signif
                <span
                  className="landing-slots"
                  aria-label="four missing letters"
                >
                  ____
                </span>
                .
              </span>
            </p>
          </div>
        </div>
        <SeenDots />
      </section>
    </div>
  );
}

const formRules = [
  {
    kind: "Noun → adjective",
    endings: "-ance / -ence → -ant / -ent",
    examples: "significance → significant",
    note: "Most -ance/-ence nouns have a matching -ant/-ent adjective.",
  },
  {
    kind: "Noun → adjective",
    endings: "-ity → drop -ity",
    examples: "scarcity → scarce",
    note: "The adjective sometimes adds -e or -ous back.",
  },
  {
    kind: "Noun → verb",
    endings: "-tion / -sion → -ate / -e",
    examples: "production → produce, productive",
    note: "Check the sentence: does it need an action or a description?",
  },
  {
    kind: "Field → person",
    endings: "-ology → -ologist / -ological",
    examples: "biology → biologist → biological",
    note: "“Biolo___ have shown…” needs a person: biologists.",
  },
  {
    kind: "Noun → adjective",
    endings: "-ment → -mental",
    examples: "environment → environmental",
    note: "The verb is usually the noun without -ment: develop.",
  },
  {
    kind: "Adjective → adverb",
    endings: "-ly (-al → -ally, -ic → -ically)",
    examples: "rapid → rapidly",
    note: "Use the adverb when the word describes a verb or another adjective.",
  },
];

const learnerExamples = [
  {
    place: "A grad-school applicant in Seoul",
    situation:
      "Reads academic passages well, but loses points on word endings.",
    pattern: "Grammar ending",
    practice:
      "Use subjects, helper verbs, and time clues to choose the ending.",
  },
  {
    place: "A study-abroad student in Tokyo",
    situation: "Runs out of time and leaves some word blanks unfinished.",
    pattern: "Skipped / time pressure",
    practice:
      "Read the sentence signal first, then retrieve the missing letters faster.",
  },
  {
    place: "A learner in Europe moving from IELTS",
    situation:
      "Understands the passage, but is new to TOEFL’s Complete the Words format.",
    pattern: "Word form",
    practice:
      "Notice whether the sentence needs a noun, verb, adjective, or adverb.",
  },
];

function HowVisual({ step }: { step: number }) {
  if (step === 1) {
    return (
      <div className="landing-how-visual landing-how-read" aria-hidden="true">
        <p>
          It increases the{" "}
          <span className="landing-nowrap">
            resi<b>_ _ _ _ _ _</b>
          </span>{" "}
          of an ecosystem.
        </p>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="landing-how-visual landing-how-review" aria-hidden="true">
        <span>
          <del>resilient</del> <ins>resilience</ins>
        </span>
        <small>Why · “Increases the” needs a noun here: resilience.</small>
      </div>
    );
  }
  return (
    <div className="landing-how-visual landing-how-pattern" aria-hidden="true">
      <span className="landing-how-tag">When mistakes repeat</span>
      <strong>Word form</strong>
      <small>A repeated word-form mix-up.</small>
      <b className="landing-how-arrow">↓</b>
      <div className="landing-how-drill">
        <span className="landing-how-tag">Targeted drill · 1 of 5</span>
        <p>
          Seasonal{" "}
          <span className="landing-nowrap">
            adapta<b>_ _ _ _ _</b>
          </span>{" "}
          helps animals survive the winter.
        </p>
        <em>Practise word forms →</em>
      </div>
    </div>
  );
}

const faqs = [
  [
    "How is this different from a normal practice test?",
    "A practice test gives you a score. Pattern Study shows you what is behind it. It sorts every mistake into one of 23 types, such as verb or noun, then gives you five sentences on that exact skill. Words you missed come back in new sentences, so you practise what you need instead of starting another random test.",
  ],
  [
    "How close is it to the real TOEFL task?",
    "You practise the same skill in the same format: a short academic passage with ten words to complete. Our three-minute clock helps you build speed, and you can pause it. Every passage is original and built around the patterns this task uses. Pattern Study is independent and is not affiliated with or endorsed by ETS.",
  ],
  [
    "What do I get for free?",
    `${FREE_PASSAGE_LIMIT} full passages, chosen by you from 8 topics. Your mistake review, retries and follow-up drills are all included. You don’t need a card or an account.`,
  ],
  [
    "What happens after the free passages?",
    `You keep your results and can go on practising their drills. Full access is planned at US$${MONTHLY_PRICE_USD}/month. Join the waitlist and we’ll email you when it’s available. You pay nothing today.`,
  ],
  [
    "Can I practise on my phone?",
    "Yes. It is designed for phones first and also works on tablets and computers. A passage takes about three minutes, so it fits into a short break. Use the same browser each time to keep your progress together.",
  ],
  [
    "What happens to my data?",
    "Your practice history is saved in your own browser, not in an account. Your answers are sent to us only to be checked, and we don’t save them in our database. If you join the waitlist, we store your email to contact you about access. We also count how many people reach each step, such as finishing a passage or viewing our price, without recording who they are.",
  ],
];

export function LandingPage() {
  return (
    <div className="learner-page landing-page">
      <header className="learner-nav landing-nav">
        <Link href="/" className="learner-brand">
          pattern study
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/practice">Practice</Link>
          <Link href="/dashboard">Progress</Link>
        </nav>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <p className="learner-eyebrow">
              TOEFL Reading · Complete the Words
            </p>
            <h1>
              Still losing points on{" "}
              <span className="landing-scribble">Complete the Words?</span>
            </h1>
            <p className="landing-lede">
              It’s usually because you’re unfamiliar with the topic, or with
              that particular form of the word. Practise with Pattern Study’s
              method, track your patterns, and watch your score climb.
            </p>
            <a className="landing-hero-next" href="#traps-heading">
              Why the blanks cost you points ↓
            </a>
          </div>
          <DiagnosisPreview compact />
        </section>

        <section
          className="landing-section landing-traps"
          aria-labelledby="traps-heading"
        >
          <div className="landing-section-heading">
            <p className="learner-eyebrow">Why you lose points</p>
            <h2 id="traps-heading">
              Knowing many words isn’t the same as finding them in a blank.
            </h2>
            <p>
              Complete the Words gives you only the first letters. You have to
              recall the rest quickly, in the right form, inside a topic that
              may be new to you.
            </p>
          </div>
          <div className="landing-trap-grid">
            <article>
              <span className="landing-trap-number">Problem 1</span>
              <h3>An unfamiliar topic</h3>
              <p>
                Passages jump between subjects such as oceanography, geology,
                archaeology and psychology. In a field you rarely read about,
                even a word you know can refuse to come to mind.
              </p>
              <div className="landing-trap-example">
                <span>Example · oceanography</span>
                <p>
                  Warmer water holds less dissolved{" "}
                  <span className="landing-trap-blank">
                    oxy<b>gen</b>
                  </span>
                  , so deep-sea fish move toward cooler layers.
                </p>
              </div>
              <p className="landing-trap-label">
                Shows up as <strong>Word retrieval</strong>
              </p>
            </article>
            <article>
              <span className="landing-trap-number">Problem 2</span>
              <h3>The right word, the wrong form</h3>
              <p>
                You know <em>significance</em> from your word list, but the
                sentence needs the adjective. If you’ve never practised how the
                word changes, you can’t complete it.
              </p>
              <div className="landing-trap-example">
                <span>Example · word family</span>
                <p>
                  The study found a{" "}
                  <span className="landing-trap-blank">
                    signific<b>ant</b>
                  </span>{" "}
                  rise in ocean temperature.
                </p>
              </div>
              <p className="landing-trap-label">
                Shows up as <strong>Word form</strong>
              </p>
            </article>
          </div>
        </section>

        <section
          className="landing-section landing-rules"
          id="rules"
          aria-labelledby="rules-heading"
        >
          <div className="landing-section-heading">
            <p className="learner-eyebrow">Word-form patterns</p>
            <h2 id="rules-heading">
              Learn one word,{" "}
              <span className="landing-nowrap">recognise its family.</span>
            </h2>
            <p>See how sentence clues help you choose the right form.</p>
          </div>
          <figure className="landing-worked" aria-label="Worked example">
            <span className="landing-worked-tag">Worked example</span>
            <div className="landing-worked-step">
              <h3>
                <span aria-hidden="true">1</span> Notice the change
              </h3>
              <p className="landing-worked-pair">
                <span>
                  <span className="landing-worked-word">
                    abund<mark>ance</mark>
                  </span>
                  <small>Noun</small>
                </span>
                <ArrowRight size={22} aria-label="becomes" />
                <span>
                  <span className="landing-worked-word">
                    abund<mark>ant</mark>
                  </span>
                  <small>Adjective</small>
                </span>
              </p>
              <p className="landing-worked-rule">
                <b>-ance → -ant</b> Same family. Different job.
              </p>
            </div>
            <div className="landing-worked-step">
              <h3>
                <span aria-hidden="true">2</span> Use the sentence clue
              </h3>
              <p className="landing-worked-sentence">
                Coral reefs support an{" "}
                <span className="landing-worked-clue" data-role="adjective">
                  abundant
                </span>{" "}
                <span className="landing-worked-clue" data-role="noun">
                  variety
                </span>{" "}
                of marine life.
              </p>
              <p className="landing-worked-why">
                Here, <b>abundant</b> describes the noun “variety”.
              </p>
            </div>
          </figure>
          <div className="landing-explore">
            <h3>Explore more word-form patterns</h3>
            <p>Open a pattern to see examples.</p>
            <ul className="landing-rule-list">
              {formRules.map((rule) => (
                <li key={rule.endings}>
                  <details>
                    <summary>
                      <span className="landing-rule-kind">{rule.kind}</span>
                      <span className="landing-rule-endings">
                        {rule.endings}
                      </span>
                      <i aria-hidden="true" />
                    </summary>
                    <p className="landing-rule-examples">{rule.examples}</p>
                    <p className="landing-rule-note">{rule.note}</p>
                  </details>
                </li>
              ))}
            </ul>
            <p className="landing-rule-footnote">
              There are exceptions, but these rules work most of the time. If
              you can’t recall a word’s other form, try the rule first.
            </p>
          </div>
        </section>

        <section
          className="landing-section landing-proof"
          aria-labelledby="proof-heading"
        >
          <div className="landing-section-heading">
            <p className="learner-eyebrow">See the diagnosis</p>
            <h2 id="proof-heading">One mistake becomes a clear next step.</h2>
            <p>
              This static example uses a sentence, explanation, pattern rule,
              and drill from Pattern Study’s real practice content.
            </p>
          </div>
          <DiagnosisPreview />
        </section>

        <section
          className="landing-section landing-audience"
          aria-labelledby="audience-heading"
        >
          <div className="landing-section-heading">
            <p className="learner-eyebrow">Who it’s for</p>
            <h2 id="audience-heading">
              Different situations. A more specific practice plan.
            </h2>
            <p>
              These are example learners, not testimonials or real user results.
            </p>
          </div>
          <div className="landing-learner-grid">
            {learnerExamples.map((learner) => (
              <article key={learner.place}>
                <span className="landing-example-tag">Example learner</span>
                <h3>{learner.place}</h3>
                <p>{learner.situation}</p>
                <dl>
                  <div>
                    <dt>Likely pattern</dt>
                    <dd>{learner.pattern}</dd>
                  </div>
                  <div>
                    <dt>Drill practises</dt>
                    <dd>{learner.practice}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section
          className="landing-section landing-method"
          id="method"
          aria-labelledby="method-heading"
        >
          <div className="landing-section-heading">
            <p className="learner-eyebrow">How it works</p>
            <h2 id="method-heading">A little practice. A clearer pattern.</h2>
          </div>
          <div className="landing-steps">
            {[
              [
                "Read and complete",
                "Fill the missing letters in a short academic passage. The timer is a guide; finish at your own pace.",
              ],
              [
                "Review in context",
                "See your answers in the passage, with a short explanation for each word.",
              ],
              [
                "Practise your pattern",
                "When the same kind of miss repeats, work on it with five focused sentences.",
              ],
            ].map(([title, copy], index) => (
              <article key={title}>
                <span className="landing-step-number">0{index + 1}</span>
                <HowVisual step={index + 1} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="landing-section landing-progress"
          aria-labelledby="progress-heading"
        >
          <div className="landing-section-heading">
            <p className="learner-eyebrow">Progress</p>
            <h2 id="progress-heading">
              See what repeats, and what you’ve cleared.
            </h2>
            <p>
              Your mistakes are sorted into five groups, with the exact
              type under each one. Get all 5 sentences right in a drill to clear a
              mistake. If you miss it again later, it comes back.
            </p>
          </div>
          <ProgressPreview />
        </section>

        <section
          className="landing-section landing-free"
          aria-labelledby="free-heading"
        >
          <div>
            <p className="learner-eyebrow">What’s free</p>
            <h2 id="free-heading">
              Learn the loop before you decide anything.
            </h2>
          </div>
          <ul>
            <li>
              <Check size={18} aria-hidden="true" /> {FREE_PASSAGE_LIMIT}{" "}
              original passages
            </li>
            <li>
              <Check size={18} aria-hidden="true" /> Unlimited retries on those
              passages
            </li>
            <li>
              <Check size={18} aria-hidden="true" /> Unlimited targeted drills
              for those passages
            </li>
          </ul>
          <div className="landing-free-action">
            <PracticeLink />
            <p>
              Full access may be ${MONTHLY_PRICE_USD}/month later.{" "}
              <Link href="/waitlist">Join the interest list</Link> — no payment
              is taken.
            </p>
          </div>
        </section>

        <section
          className="landing-section landing-faq"
          aria-labelledby="faq-heading"
        >
          <div className="landing-section-heading">
            <p className="learner-eyebrow">FAQ</p>
            <h2 id="faq-heading">Before you start</h2>
          </div>
          <div>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="landing-closing" aria-labelledby="closing-heading">
          <p className="learner-eyebrow">Ready for a useful answer?</p>
          <h2 id="closing-heading">
            See what your next passage can teach you.
          </h2>
          <PracticeLink />
        </section>
      </main>

      <footer className="landing-footer">
        Pattern Study · Independent TOEFL Complete the Words practice
      </footer>
    </div>
  );
}
