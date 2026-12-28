# PatternPilot — Product Source of Truth

This is the single source of truth for product decisions. Every tool (Codex, ChatGPT, Claude) and every contributor reads this before working. **Whenever a decision is made anywhere, update this file.**

Last updated: 2026-12-28 (32 passages; one answer per blank; drills built from the actual mistakes)

---

## 1. What PatternPilot is

A practice tool for the **"Complete the Words"** task in the new TOEFL format. Learners fill in missing word endings in short academic passages. PatternPilot then tells them **why** they got answers wrong (the error pattern) and gives them a short targeted drill for that pattern.

**Positioning:** *Your score is a signal, not a verdict.* Every session should end with one clear next step, not just a number.

## 2. Target users and markets

- **Who:** TOEFL test-takers preparing for study abroad, especially those who can understand passages but lose points on word forms and endings.
- **Where:** Japan, Korea, Europe. **Not mainland China.** Marketing channels, payment methods and operations differ, so China is out of scope.
- **Market notes:**
  - Korea is likely the strongest TOEFL market. Prioritize it for early tests and a Korean landing page.
  - Japan: many learners take TOEIC or Eiken instead. TOEFL demand comes mainly from study-abroad applicants.
  - Europe: IELTS is often preferred. Learners in Europe are a secondary audience.
- **UI language:** English first. Korean (then Japanese) translations of the landing page come after demand is shown.

## 3. Current milestone: v0.2

> **PatternPilot v0.2 = one polished learning loop, 3 original passages, safe admin access, and a diagnosis worth paying for.**

**Deadline:** 2026-10-12 (about 2 weeks)

### Scope, in this order
1. **Admin protection**
   - Protect `/admin/questions` and every `/api/admin/*` route.
   - Remove or hide the "Question studio" link from the normal learner UI.
   - An admin secret stored as a server environment variable is enough for the MVP.
2. **Stop backend and infrastructure work.** The database layer is good enough for now.
3. **Redesign one complete learner flow:**
   `Complete the Words → Submit → See mistakes → Understand pattern → Start targeted practice`
   Design the whole flow first (see §7, UI direction), then build it.
4. **3 excellent original passages**, deliberately designed to trigger every error type in §5 so they exercise the scoring and diagnosis system.
5. **Keep practicing:** after results, a **Next passage** card sends the learner to the next passage they haven't done. This repeats until the **free limit (2 unique completed passages, configurable)**. After that, *Next passage* opens the **paywall** screen. In v0.2 the paywall's button leads to a waitlist or pre-order page (no real payment yet, see §8). Retries and targeted drills don't count toward the limit. Next passage follows the fixed seeded order and chooses the next uncompleted passage.
6. **Progress page** (§7, screen 4): shows how the loop works over time, from patterns to drills to cleared. Browser storage only.
7. **Minimal online link for the learner test.** The only infrastructure exception in v0.2, kept as small as possible:
   - The Node server serves the built website and the API from one domain (the Vite `/api` proxy is local-only).
   - **One** always-on application instance (not autoscale: practice sessions live in server memory) plus a managed PostgreSQL database. Run migrations and seed the 3 passages.
   - `ADMIN_SECRET` and `DATABASE_URL` set as production secrets; HTTPS.
   - Hide or clarify the preview sign-in screen (real authentication doesn't exist).
   - A short privacy note where the waitlist collects emails.
   - Test the full flow on the live link: practice → results → targeted drill → progress → waitlist.

### Out of scope for v0.2
- More than 32 passages (raised from 3 by the owner on 2026-12-28)
- Real payments (see §8). The paywall screen exists but its button goes to a waitlist or pre-order page.
- User accounts, beyond what the learning loop needs (practice history and the free-passage count live in the browser for v0.2)
- New backend features or infrastructure, except the minimal hosting in scope item 7
- Deferred to v0.3: error monitoring, backups beyond the host's defaults, waitlist rate limiting, shared/persistent session storage, multiple instances. (Removing Replit dependencies was also deferred here, then pulled into v0.2; see §10, 2026-11-09.)

### Definition of done
- [x] Admin routes and page protected, and the link hidden from learners
- [ ] The full learning loop works end-to-end with 3 original passages
- [ ] **5 real TOEFL learners** (ideally from Korea, Japan or Europe) have tried the loop via the online link
- [ ] **At least 3 of 5** say the diagnosis told them something useful
- [x] Landing page has no placeholder or made-up numbers (e.g., "14,280 words mapped", "© 2025")

### Decision after v0.2
- **Useful feedback and demand signals:** set up payments and run a real ads test (§8, §9).
- **Weak response:** revise the diagnosis or the concept, or keep the project as a portfolio piece.

## 4. Content rules (passages)

Real TOEFL "Complete the Words" questions are used **only as blueprints**, never as published content.

For each source question, record only the blueprint:
- topic area (e.g., ecology, psychology, archaeology)
- which words are blanked, and their type (noun suffix, verb ending, adjective or adverb form, word family, etc.)
- difficulty and where the blanks fall in the passage

Then write a **completely new passage** from the blueprint, with new sentences and a new specific subject. AI drafting is fine; a human reviews every passage. **Don't paraphrase sentence by sentence.** A close paraphrase can still infringe copyright.

**Construction rules** (from [`research/complete-the-words-patterns.md`](research/complete-the-words-patterns.md) §1, enforced by `pattern-passages.test.ts`):
- 4–5 sentences, on a new topic. Check the topic list of the local practice collection first: the same subject with the same facts is too close, even when every sentence is new. Keep the first and last sentence left whole.
- Exactly 10 blanks, starting in sentence 2, on every other word. One-letter words are skipped; names, numbers and hyphenated words are never blanked.
- The visible prefix is the first half of the word, rounded down.
- **One answer per blank** (2026-12-28). A learner must be able to work out each word from the grammar and logic of the passage. List the dictionary words with the same first letters and length, and rewrite the blank if another one fits. Watch for these/those, tense pairs (pays/paid) and near-synonyms. The same rule applies to drill sentences. **Exception:** keep a word that the collection blanks in the same way, even if a rival is possible (*transmit*, *This* + noun, *various*, *their*). Learners will meet it in that form.
- **Topics and words** (2026-12-28): reuse words that are often blanked across one of the collection's 8 topics, mixed from many passages. Never rebuild the blanks, facts or sentence order of a single original.
- These rules come from a TOEFL-*style* collection, not from ETS. Never describe the passages as official or as real TOEFL questions.

Every blank must fill in the existing fields: `prefix`, `correctAnswer`, `fullWord`, `lemma`, `partOfSpeech`, `wordFamily`, `root`, `linguisticPrefix`, `suffix`, `errorCategory`, `tags`.

## 5. Error pattern rules (diagnosis v1)

Rule-based, no AI needed for v1. Compare each wrong answer (prefix + typed letters) with the correct full word:

| Learner input | Pattern | Example (correct: *suggests*) |
|---|---|---|
| Empty | **Skipped / time pressure** | — |
| Same lemma, different inflection (-s / -ed / -ing / -er / -est) | **Grammar ending** | suggest, suggested |
| Same word family, different part of speech | **Word form** | suggestion |
| Not a real word, and the **typed letters** are close to the **missing letters** (edit distance ≤ 1 when 4 or fewer letters are missing, ≤ 2 when 5 or more) | **Spelling** | sugests |
| A real word with a different lemma | **Meaning / context** | supports |
| Not a real word and not close | **Vocabulary gap** | sugrom |

Check the rules in the order shown. The first match wins.

**Spelling closeness ignores the given prefix.** Comparing whole words would make almost any short guess look close, because the prefix is shared. Example: *reca__* for *recall*: typing `pe` (both letters wrong) is **Word retrieval**, not Spelling; typing `l` is Spelling.

**Ending-aware matching:** if the answer keeps the stem and adds a known ending (-ing, -ed, -s, -ly, -tion, -ment, -ful, -al, -ence, etc.), classify it by that ending even when the result is not a real word. Example: *larging* for *largely* is **Word form**, not **Vocabulary gap**.

**Explanation per blank:** every blank (correct or not) has one short *Why this answer* line, written per blank in a teacher's voice: quote the original sentence and explain the blank, with little jargon and no fixed template (see §7). The classification above decides `missCategory` and the pattern. The **Type** tag shows that mistake classification on wrong answers; correct rows have no tag, per §7. It is not shown as a "you did X" sentence.

**Learner-facing mistake names** (2026-12-28): five groups with 23 specific types inside, the same names on results, Progress and drills (`lib/mistake-types.ts`):

| Group | What it means | Types |
|---|---|---|
| **Word form** | Right word family, wrong form | Adverbs in -ly · Adjectives · Words ending in -le or -ly · Verb or noun · Nouns |
| **Grammar endings** | The ending doesn't match the sentence | One or more than one · Matching the verb to its subject · Past forms with -ed · Past forms without -ed · -ing forms |
| **Small words** | Short words that hold the sentence together | of/on/or · and/as/at/any · Small words with th- · Prepositions · Linking words · Words that point to a noun |
| **Spelling** | Right word, wrong letters | -ly endings · y changes to i · Double letters · Words that end in -e · Tricky spellings |
| **Vocabulary** | The word itself was hard to find | Common academic words · Clues in the sentence |

The table above decides the broad category; the word then decides the type (`focusFor`). A **skipped** word goes to the type its ending shows (*shoppers* → One or more than one, *directly* → Adverbs in -ly); small words keep their own types; only plain words (*store*, *open*) go to Common academic words. Practice saved before this change gets a type from its saved answers where the word settles it. Older mistakes with no saved word are hidden and not counted; their passages and scores stay. Scores are raw correct/total only, never TOEFL-scaled.

**Pattern detection:**
- **A pattern is one specific type**, not a group. Where this section says category, read type. 5/5 clears only the type that was practised.
- Expose only **Possible pattern** and **Pattern** in v0.2. Do not introduce separate recent or long-term pattern labels. Continue storing passage id, category and timestamp so longer-term persistence can be derived later; the current detection window remains the last five completed distinct passages, using each passage’s latest attempt.
- Patterns are found **across passages, not just within one passage**. Keep a history of every miss (category, passage, date). For v0.2 there are no accounts, so store it in the browser (`localStorage`); move it to the server when accounts arrive.
- Only the **latest attempt for each distinct passage** contributes evidence. Retries replace that passage’s previous evidence; all attempts remain in Progress history. Use the five most recently attempted distinct passages. Rank by miss count descending, then latest occurrence descending. Show up to two qualifying cards stacked vertically.
- A **pattern** is a category with **2 or more misses across the learner's last 5 passages**, without recency weighting. The card shows the evidence, e.g. *"3 similar misses across 2 passages"*. When every miss comes from one passage, the card says so instead: *"Pattern in this passage"* and *"You missed this twice in this passage."* (or *"in an earlier passage"*).
- **Possible pattern:** if no category reaches 2 misses but this passage has at least one mistake, show the category of that mistake as a *possible* pattern (if several, the one seen most often in history, then the most recent). It still offers the targeted drill, framed as a check: *"Check with 5 sentences · if you get them all, we drop it."* Only 5/5 clears that category’s misses currently contributing to the recent window. Non-perfect results do not clear evidence. Older excluded attempts and unrelated categories remain intact.
- **No mistakes:** no pattern card. Say “Nice work — no repeated pattern showed up here.” followed by “Try one more passage to check for smaller gaps that didn’t appear in this one.” The primary CTA is **Check another passage →**, using the existing next-passage/free-limit routing.
- Show at most **1–2 patterns per session**, most frequent first. The goal is one clear next step, not a report.

**Targeted practice:**
- Each pattern maps to a `weakness_categories` row: a short explanation (what the pattern is, and the signal to look for in the passage) and a **5-item drill** from `targeted_drills`.
- **The drill follows the specific mistake** (rebuilt 2026-12-28). It is built from the blanks missed in that category:
  - **Groups of five.** Each of the 23 mistake types in `data/drill-sentences.ts` has two groups. After the first, **Try another 5** offers the second; it is always optional. Later visits continue with the group after the last one practised. 5/5 on any group clears the pattern.
  - **Form or spelling.** *careful* for *carefully* means the learner didn't notice an adverb was needed (Word form: practise where adverbs go). *carefuly* means they knew it (Spelling: practise -ly endings). A skipped adverb practises the form in group 1 and the spelling in group 2. Swapped neighbouring letters, and a slip before a correct -ly, count as Spelling.
  - **Words that change the same way.** *simple / simply* practises other -le / -ly words, not adjectives in general.
  - Each group has up to two missed words in new sentences, and one look-alike where the other form is correct.
  - **Notes:** see §7, Targeted drill. Grammar terms must be accurate (*can* and *may* are modal verbs; *do* and *did* are helping verbs).
  - Every blank has exactly one possible answer. New passages need two review sentences for each blanked content word.
  - `targeted_drills` is the fallback when the missed blanks are unknown.
- Diagnosis text must be concrete, e.g., *"You recognized the meaning. The ending was the signal: after a singular subject, look for the third-person -s."*

## 6. Admin and question management

- The question editor ("Question studio") is admin-only and protected by an environment-variable secret.
- A database table editor (e.g., Drizzle Studio or the hosting provider's editor) is fine for quick edits. No extra admin UI is needed for now.
- Never expose correct answers or diagnostic metadata through public APIs. The existing tests cover this; keep them passing.

## 7. UI direction

**Visual reference (source of truth for the look):** [PatternPilot Visual Direction canvas](https://claude.ai/artifact/1LE6fjV22o6BTv44hGz7aT). It has three boards: *Visual standard*, *Passage · desktop* and *After Check answers · desktop*, plus *Drill · phone*. If this section and the canvas disagree, the canvas wins. Ask the owner for access if you can't open it.

**Screenshots (for agents that can't open the canvas):**
- [`docs/design/01-visual-standard.png`](design/01-visual-standard.png): colors, type and components
- [`docs/design/02-passage.png`](design/02-passage.png): the practice screen
- [`docs/design/03-after-check-answers.png`](design/03-after-check-answers.png): the marked passage and results on one page
- [`docs/design/04-drill-phone.png`](design/04-drill-phone.png): the targeted drill on a phone
- [`docs/design/05-practice-picker.png`](design/05-practice-picker.png): the practice picker, open
- [`docs/design/06-possible-pattern.png`](design/06-possible-pattern.png): results with only one mistake (possible pattern + next passage)
- [`docs/design/07-paywall.png`](design/07-paywall.png): the free limit reached

### Principles
1. **Reading comes first.** Passages and example sentences use the serif font. Everything around them stays small and quiet.
2. **One green.** Green is the brand color and the only action color. Orange is used only for mistakes.
3. **Never rely on color alone.** Correct answers get a check mark or underline. Mistakes are crossed out. Both still read in grayscale.
4. **Mostly flat.** Use lines instead of boxes. Depth comes only from a soft bottom edge on buttons and the pattern card. No gradients, no generic "AI SaaS" styling.

### Tokens
| Token | Value | Use |
|---|---|---|
| Ground | `#F6F6F3` | Page background |
| Surface | `#FFFFFF` | Cards, secondary buttons |
| Ink | `#17231F` | Main text |
| Ink secondary | `#55605B` | Secondary text |
| Muted | `#6B7570` | Hints, labels |
| Line | `#E3E4E0` | Dividers |
| Green | `#2E6B55` (dark `#23513F`, edge `#1F4D3C`) | Brand, primary buttons, active states |
| Green line | `#3B7A63` | Underlines for filled or correct words |
| Mint | `#EAF4EE` (border `#CFE3D8`, edge `#B9D8C7`) | Pattern card, clock notes |
| Green tint | `#E3EFE9` | Current word highlight, retry button, pattern tag |
| Mistake | `#C2410C` (background `#FBEDE5`) | Wrong letters, mistake highlight |

- **Fonts:** four roles (see §10, 2026-11-11). **Playpen Sans** (hand) for all UI, labels, buttons and body text, never below 14px; **Short Stack** (script) for page and card titles and big figures; **Courier Prime** (type) for capitalised kickers, tags and table headers at 13px; **Source Serif 4** only for the question itself (passages, drill sentences, answer words).
- **Radius:** buttons 10px · tags 4px · highlights 6px · pattern card 22px.
- **Depth:** a 3px darker bottom border (4px on the pattern card). The pattern card may add one soft green shadow.
- **Type scale (desktop):** wordmark 20 · nav tabs 14 · page heading 34 (line-height 1.3) · passage title 24 · **passage 22 serif, line-height 1.8** · subheading 16 · meta 13 · timer 18 · buttons 15 · small hints 12. Nothing below 12px.
- **Spacing:** 8px grid. Content column **825px** wide on desktop (about 75 characters per line). Vertical gaps between blocks 12–24px; heading block (label → heading → subheading) has a little more air (12px / 10px).
- **Fit:** on a 1440×800 laptop window at 100% zoom, the whole practice screen (passage and **Check answers**) must fit without scrolling. The reference design ends at about 600px.

### Components
- **Top nav:** lowercase `patternpilot` wordmark · *Practice* / *Progress* tabs (active tab has a 3px green underline) · account avatar.
- **Buttons:** Primary = green fill with white text. Secondary = white fill with a gray border. Retry = green tint with dark-green text and a rotate-back icon (Lucide `rotate-ccw`). All three have a 3px bottom edge.
- **Practice clock:** bold numbers with two square buttons, pause and restart. **Default 3:00**, no ring. Pausing keeps the passage visible and editable. Restart returns to 3:00, keeps the answers and offers **Undo**. At 0:00 learners can finish at their own pace or restart. One mint line under the clock explains each state.
- **Word blanks:**
  - Empty: a gray short line under each missing letter.
  - Typing: the current word gets a green-tint background. Typed letters have a green underline **below** the letter, never through it. Show a caret.
  - Filled: the whole word gets a green underline.
- **Practice menu:** never use the browser's native `<select>` menu. The button shows the current topic (e.g. *History*), not a passage number. Passages are grouped under 8 topics (`PASSAGE_GROUPS` in `product-config.ts`; every new passage must be added to one). On a computer it opens a panel: topics on the left, that topic's passages on the right. On a phone it fills the screen and one topic unfolds at a time. The top line shows how many free passages are left. Rows are at least 44px tall. **No finished counts, checks or scores**, because passages are meant to be redone. `docs/design/05-practice-picker.png` shows the earlier design.
- **Pattern tags:** 4px radius. Tint `#E3EFE9` for the learner's main pattern, neutral gray for other types.

### Screens
**1. Passage (practice)**
- Label `READING / COMPLETE THE WORDS`.
- Heading: *"Complete each word with the missing letters."* Subheading: *"A little practice. A clearer pattern."*
- Meta row: the topic menu on the left, the practice clock on the right.
- Passage title, then the serif passage with the blanks.
- Bottom: one row directly under the passage, right-aligned: the hint *"Tab to move between words"*, then the **Check answers** button. No word counter, no *"You can check with blanks left"* text and no footer.

**2. After Check answers (one page, not two)**
- **Top: the passage, marked in place.** Correct words get a green underline. Mistakes get an orange-tint background, with the wrong letters crossed out and followed by the correct letters. A legend above uses the words themselves as samples: *correct* (underlined) `5` and *mistake* (styled as a mistake) `3`.
- **Below: the results** (the page opens scrolled to this point, but a line or two of the passage should still show at the top so learners know they can scroll up):
  - `5 of 8 correct · 5:21`
  - **Pattern card** (mint, 22px radius): a solid green *PATTERN* badge, the pattern name in large type with a highlighter mark (e.g., *Word **form***), one line of feedback (*"Right word family, wrong job in the sentence."*), the **seen-dots** (one filled dot per time this pattern has been seen, with a small "seen 3 times" label) and an evidence line (*"3 similar misses · across 2 passages"*), and the **Practice word form →** button with *"Practice 5 more like this · 2 min"*.
  - **Answer review:** "Review your N mistakes" (from this passage), one card per mistake: `01 · Word form · Verb or noun` chip (group, then type; the group is left out when the type already says it), *Your answer → Correct answer*, then **Context** (about five words either side of the blank, every blank filled in, the answer highlighted) and **Why**. Correct answers fold into one "✓ 6 correct answers · Show answers and explanations" row (open by default when everything is correct). Then links: *Review passage* (jumps to the marked passage below) and *View progress →*, then the next-passage card.
    - **Why text** (Playpen Sans, 15–16px): write it the way a teacher would when marking: **quote the original sentence and explain this blank**. Don't keep pointing out what the learner did wrong, avoid grammar jargon, and don't force every row into the same template. Examples: *"'Increases the' needs a noun here: resilience."* · *"'Growth and survival' pairs two nouns."* · *"'Are now studying' describes an action in progress."* · *"'Can support' takes the plain verb."*
  - **Possible-pattern variant** (when no category has 2+ misses): the **same mint card** as the pattern card (same highlighter, depth and button), with two differences: the badge is *POSSIBLE PATTERN* in white with a dashed green outline (instead of solid green), and the seen-dots show one filled dot plus one **dashed empty dot** (the threshold). Copy: *"Just one slip here, but it looks like the kind that tends to repeat."* and *"Seen once so far · one more makes it a pattern"*. Button: **Check with 5 sentences →**.
  - **Seen-dots** are the shared indicator for both cards: filled green dot = one occurrence; dashed empty dot = still needed to become a pattern. No ring chart.
  - **Next passage card** at the bottom (white card with a 3px bottom edge): `NEXT PASSAGE` label, title, *topic · 3 min · N free passages left*, a **Try again** retry button, and a primary **Next passage →** button (**Check another passage →** for an all-correct result).
  - **Paywall** (when the free limit is reached): a centered white card with *"Keep going: 30 more passages are waiting."*, a mint summary (*"13 of 16 correct · Pattern: Word form"*), three short benefits, a primary **Unlock full access · [PRICE]** button with the note *"No payment is taken today."*. It opens the email page, which says payments are not open yet and that leaving an email opens every passage free as a seed user, and a text link *"Not now: review my answers"*. See `docs/design/07-paywall.png`.
- **Table rules:** answer words must never break across lines (`white-space: nowrap`); if space is tight, the *What happened* column shrinks instead. Every row, including correct answers, gets its **own** Why line written for that blank (never a generic line like *"Correct form for this sentence."*). The Type tag shows the learner's mistake type (from the §5 classification). Correct rows have no tag.
- There is no separate review page.

**3. Targeted drill (phone reference)**
- Close button, segmented progress (5 steps), `3/5`.
- `WORD FORM PRACTICE` label and the serif sentence. After checking: the clue word gets a dashed underline and the answer a solid one, each with its grammar label underneath (*modal verb*, *base verb*), clear of the line. Below a thin line: ✓ *Correct* or ✗ *Not quite*, and one short rule the first time it appears in a group. The focus is hidden until the first answer, so it doesn't give the form away. This replaces the sentence-style explanation in drills only; results keep theirs.
- Full-width button **directly under the sentence or feedback**, not at the bottom of the screen, so it stays near the phone keyboard.

**4. Progress** (redesigned 2026-12-28; `docs/design/08-progress.png` shows the earlier design)
It answers two questions: what kinds of mistakes do I make, and what should I practise next? Missed words are not listed here; they are on each passage's results. Order: one-line summary → Practise next → Your mistakes → Drill results → Passages. Passage figures use the **latest attempt per distinct passage**. Never TOEFL-scaled.
- **Summary:** one line, *2 passages · 55% correct · 5 drills*.
- **Practise next** (mint card): the type with the most active misses, its group and **Practise 5 sentences**. With nothing active: *Try another passage*.
- **Your mistakes:** the five groups, most misses first. Left: the group with its miss count underneath. Middle: only the types the learner missed (three, then *N more types*). No example words. The last drill shows beside the type as five dots (*3 of 5*). Right: **Practise →**. Light lines separate types, running from the type to its button; darker full-width lines separate groups.
- **Buttons on this page:** the standard under *Components*. Primary (the main next step) = green fill with white text. Secondary (**Practise →**, and **Review →** beside a passage) = white fill with a gray border and ink text. Both have a 3px bottom edge. No text links.
- **Groups without misses and cleared types:** Groups without misses share one quiet line at the end, such as *No misses in Word form, Small words, or Spelling*. Cleared types share the next line, such as *✓ Mistakes cleared: One or more than one*, with no fold and no button. An older drill that cleared a whole group is left out while that group still has misses. No *Pattern* / *Possible pattern* labels here.
- **Drill results:** one chart of the last 12 drills, scored out of 5, with a dotted line at 5 of 5. Learners choose a type to see it as the green line; other drills are gray dots. Hidden until a drill exists.
- **Passages:** newest first; title, group · date, *7 of 10* and **Review**.
- **Empty state:** *"Finish a passage to see your mistakes here."*, **Start practice**, and a labelled example, also used on the homepage.
- **Data (browser storage):** a drill log `{category, score, total, timestamp}`, where `category` is the type.

## 8. Payments (after v0.2)

- Use a **merchant of record** (Paddle, Lemon Squeezy or Creem) so EU VAT, Japanese consumption tax and Korean VAT are handled by the provider. **Check that the provider accepts sellers based in China and supports payouts to them before choosing.**
- Stripe doesn't accept sellers based in mainland China. Don't use it.
- Start as an individual seller. Register a company only once revenue justifies it.
- Minimal setup: a hosted checkout link, plus a webhook to the server that unlocks full access. Identify users either by email login or by a license key issued by the provider.
- Until then, any "Unlock full access" button can lead to a waitlist or pre-order page.

## 9. Testing demand (can run alongside v0.2)

- A simple landing page with a clear price and a **waitlist or pre-order** button.
- A small ad budget with a hard cap (e.g., US$100–200), Korea first.
- Funnel to track: **ad click → try free passages → see diagnosis → start checkout (or join waitlist) → pay**.

## 10. Decision log

| Date | Decision | Why |
|---|---|---|
| 2026-09-27 | Question storage moved to Postgres | Durable question bank |
| 2026-09-28 | Target Japan, Korea and Europe, not China | Different operations and payment methods |
| 2026-09-28 | v0.2 = one polished loop with 3 passages, not 15 | Validate the diagnosis before producing lots of content |
| 2026-09-28 | Stop backend work after admin protection | Infrastructure is ahead of the product |
| 2026-09-28 | Real questions used only as blueprints | Copyright |
| 2026-09-28 | v0.2 success = 5 real learners, at least 3 find the diagnosis useful | Needs outside validation, not only the founder's judgment |
| 2026-09-28 | Payments via a merchant of record, after v0.2 | Handles tax in each market; no company needed to start |
| 2026-09-28 | UI direction set (§7): green brand, serif reading surface, flat with soft depth | Visual standard agreed on the design canvas |
| 2026-09-28 | Marked passage and results on one page after Check answers | Learners see mistakes in context without switching pages |
| 2026-09-28 | Every mistake shows "You" and "Why" lines; ending-aware matching | The explanation must respond to what the learner actually typed |
| 2026-09-28 | Timer defaults to 3:00 | Short, focused sessions |
| 2026-09-28 | Patterns tracked across passages; single mistakes shown as a "possible pattern" with a drill | One passage is too little evidence; learners should always get a next step |
| 2026-09-28 | Next passage flow until 2 free passages, then a paywall (waitlist in v0.2) | Keeps learners practicing and tests willingness to pay |
| 2026-09-28 | Encouraging, passage-specific all-correct copy; Check another passage CTA; only Possible pattern / Pattern labels | Avoid overclaiming mastery or presenting long-term persistence before it is supported |
| 2026-09-29 | Classify the actual answer on the server; preserve the Type column’s tested skill and existing browser history | Pattern evidence and drills must follow what the learner typed |
| 2026-09-29 | Results Type column shows the learner's mistake type; correct rows have no tag | Must match the pattern card now that diagnosis follows the typed answer |
| 2026-09-29 | Spelling compares typed vs missing letters, stricter for short endings | Whole-word distance mislabelled guesses as spelling slips |
| 2026-09-29 | Progress page in v0.2: summary, Patterns & practice table, one drill-accuracy chart, Passages; no passage chart, no Skills tested | One clear, actionable view; 1–3 passages can't show a trend |
| 2026-09-29 | New status "Cleared" after a 100% drill; statuses are plain labels; Progress actions are text links | Learners see when a pattern is beaten; Progress is for looking back, the results page keeps the primary CTA |
| 2026-09-29 | Keep dictionary entry recal: reca + l is Context / meaning | Real-word rule takes precedence over the originally requested Spelling example |
| 2026-09-29 | Keep Cleared visible beyond the five-passage window until a new miss occurs | Preserve drill achievements without treating later misses as cleared |
| 2026-09-30 | Add minimal single-instance hosting to v0.2 (scope item 7); monitoring, rate limiting, session storage and Replit cleanup deferred to v0.3 | Remote learners in Korea, Japan and Europe need an online link to run the 5-learner test |
| 2026-10-09 | Host on Render, Singapore region: one Starter web service (Docker, serves site + API) and Render Postgres Basic, about US$13/month plus the domain; deploys are manual (see `docs/deploy.md`) | Simplest single-instance setup with managed Postgres and HTTPS; closest Render region to Seoul and Tokyo; manual deploys avoid restarts during learner sessions |
| 2026-10-10 | Homepage redesigned for engagement: real diagnosis demo plus labelled example learners; no testimonials or numbers until real learners give permission. | Show who PatternPilot is for while keeping the pre-test landing page honest |
| 2026-11-09 | Replit removal pulled forward from v0.3 into v0.2: delete the Replit config, plugins, platform overrides, mockup sandbox and unused template UI kit | The owner asked for it; Render is now the host, so the Replit pieces are unused and the platform overrides blocked native Apple Silicon builds |
| 2026-11-10 | Homepage adopts an original academic-workbook visual layer: paper texture, pen-like borders and teacher annotations, without Looseleaf code or assets | Add warmth and personality while preserving PatternPilot’s green editorial system, readability and honest claims |
| 2026-11-11 | Homepage hero becomes a one-blank "Try one word" demo; homepage and the Progress empty state show a labelled example of Progress; Progress gets a Next step line | Visitors feel the diagnosis in seconds and see the loop over time; every Progress visit ends with one clear next step |
| 2026-11-11 | Homepage positioning: "Still losing points on Complete the Words?" Two traps named (unfamiliar topic → Word retrieval; known word, wrong form → Word form), plus a free reference section of six word-form rules (-ance → -ant, -ity, -tion, -ology, -ment, -ly) | The owner's core user problem: learners who study word lists and hard articles still lose points because of topic unfamiliarity and word-family gaps. Rules are homepage content only; no in-app rules feature yet |
| 2026-11-11 | Homepage background is an embossed handmade-paper texture (original SVG noise and lighting, with fibres and specks), and homepage headings and the wordmark use Short Stack (Google Fonts, OFL). Body text keeps Source Sans 3 and reading text keeps Source Serif 4; learner screens are unchanged. A sage desk with a paper sheet was tried and rejected | The owner wanted a tactile paper feel and a hand-drawn heading font like Looseleaf's. Looseleaf's own font (Kevin Sans) is the author's custom font, so a free font with a similar style was used instead |
| 2026-11-11 | Homepage CTA reads "Do a full passage →" instead of "Try two passages free"; homepage buttons and the Practice / Progress nav tabs use a pencil-outline style (paper fill, uneven dark ink outline, dark Short Stack text, mint tint on hover) instead of the green filled button. This is a homepage-only exception to "one green action colour"; learner screens keep green buttons | "Free" in the main button made learners think about being charged; the free limit is still explained in the What's free section and FAQ. The old button style clashed with the paper look |
| 2026-11-11 | Homepage hero leads with the "Try one word" demo (left on desktop, first on phones, larger), then the headline; the hero has no button, only a quiet link down to "Why you lose points". "Do a full passage" buttons stay in later sections | The owner wants the eye to go demo → headline → the traps section, not to a button first |
| 2026-11-11 | The paper look now covers the learner screens too (practice, results, drill, Progress, unlock, waitlist): same paper texture, Short Stack wordmark and headings, and pencil-outline buttons and nav tabs instead of green filled buttons. Passage and drill text stay in Source Serif 4, labels in Source Sans 3; the pattern card keeps its mint fill. This replaces the "learner screens unchanged / keep green buttons" notes in the two rows above | The owner wanted every page to match the homepage. Practice still fits a 1440×800 window |
| 2026-11-11 | Homepage "How it works" uses numbered circles over three tall taped cards; step 3 shows the pattern card leading into a targeted-drill sentence. The Progress pattern table becomes four columns (Pattern & evidence, Status, Latest drill, Next step): the active Pattern row is tinted mint, cleared rows are quieter with "Previously:" evidence, and each row has one next step (Practise / Start drill / Review). The drill chart is titled "Recent drill results", other categories use a dashed line, and the legend explains that 100% clears a pattern. The homepage example uses the same table | The owner shared two reference designs and asked for their structure, not a copy. The table now answers "what should I do next?" row by row |
| 2026-11-11 | All product text follows four type roles modelled on Looseleaf's typography, using free Google Fonts (no Looseleaf code or fonts): **hand** (Playpen Sans) for all UI and body text, never below 14px; **script** (Short Stack) for page and card titles and big figures; **type** (Courier Prime) for kickers, tags and table headers in capitals, 13px; and **question** (Source Serif 4) for the TOEFL question text itself: passages, drill sentences, the demo sentence, rule word examples and answer words. Geist and Source Sans 3 are no longer used. The homepage hero title drops to 36px so "Complete the Words?" fits its column | The owner asked for Looseleaf-style typography on every text except the question itself, which stays a plain reading face like the real test |
| 2026-11-11 | The results "Type" chip shows one word per category: Grammar (Grammar ending), Form (Word form), Spelling, Recall (Word retrieval), Context (Context / meaning). The full category name stays in the tooltip and for screen readers; everywhere else (pattern card, Progress, drills) keeps the full name | "Context / meaning" wrapped onto two lines in the chip and made the column noisy |
| 2026-11-11 | Homepage word-form section restructured: heading "Learn one word, recognise its family." with the subtitle "See how sentence clues help you choose the right form."; one worked-example card in two steps (1 Notice the change: abundance → abundant, noun → adjective, -ance → -ant; 2 Use the sentence clue: "Coral reefs support an abundant variety of marine life.", with adjective and noun marked); then "Explore more word-form patterns" as an expandable list of the six rules (type of change, endings, then examples and a note when opened). The separate "Sentence signal" tip is folded into step 2 | The owner shared a reference layout (structure only) because the old six-card grid was harder to scan |
| 2026-11-11 | Results page restructured: results come first ("Results" kicker, "Your passage review", "6 / 8 correct | 2 mistakes · Time taken 0:32"), with the marked passage moved below as the "Review passage" target. The pattern card is horizontal (badge "Pattern across recent passages", category, evidence chip and tip on the left; the drill button and "5 focused sentences" on the right). The answer table becomes one card per mistake with a short context snippet, and correct answers fold into one row. The homepage footer now reads "Pattern Study · Independent TOEFL Complete the Words practice" | The owner shared a reference layout (structure only); learners see their score, pattern and next step before re-reading the passage |
| 2026-11-11 | Progress follows a second reference: three labelled stats, a three-part mint Next step banner, columns renamed *Current status* and *Action*, no mint row tint, a "New miss since the last perfect drill" note, and the footnote "A perfect drill clears a pattern. A later miss can bring it back." The results pattern card is simplified to kicker, pattern name, evidence and one action ("5 focused sentences"); the seen-dots and the tip are dropped and the score line is smaller. Pattern evidence reads "2 similar misses across 2 passages". On results, the "Review passage / View progress" links are removed and the Next passage card moves below the marked passage, so the page reads score → pattern → mistakes → passage → next passage. On the homepage the "No account needed…" note is removed and "Trap 1/2" labels read "Problem 1/2" | The owner shared reference layouts (structure only) and asked for those copy changes |
| 2026-11-12 | The homepage "Try one word" demo uses the same letter-slot blank as practice and a new sentence: "By analyzing the light emi____ from celestial bodies like stars, astronomers can infer their distance from Earth." (answer *emitted*, 4 letters, Astronomy). emit / emits / emitter / emitting → Word form; one edit off (e.g. *emited*) → Spelling; anything else → no label. After Check, the card shows three parts split by thin rules: *Why emitted?* (one sentence plus "the light that is emitted → the light emitted"), a *Word family* table (verb · noun · past participle: emit/emission/emitted ✓, admit/admission/admitted) and a *Spelling tip* (emit → emi**tt**ed, double the t before -ed); then Try again / Do a full passage and "Repeated misses become a pattern to practise with five focused sentences.". The lower homepage example keeps resilience. The drill chart always shows one solid green line (the main pattern, or the first drilled one) and dashed lines for the rest, with matching legend swatches | The owner picked this sentence; *emitted* can show both a form miss and a spelling miss (double t), which "celestial" couldn't. The demo blank looked different from the real one |

### Learner UI implementation notes (2026-09-28)

- Admin access requires the API-only ADMIN_SECRET through a Bearer header. The editor prompts before loading data, keeps the secret only in memory and clears its isolated query cache on lock or navigation.

- The 3:00 timer is advisory: at zero, learners can still finish and submit. Results show the time the clock ran, across restarts, which can exceed three minutes. If the learner paused, it reads "2:10 on the clock" instead of "Time taken 2:10".
- Pattern evidence now uses the latest attempt from each of the last five distinct passages. Both repeated and possible patterns offer a category-specific drill; a 5/5 drill clears only that category’s misses contributing to the current five-passage window. All attempts remain visible in Progress. The next-passage card now routes to the next unfinished seeded passage or to the waitlist offer after two unique completions.
- The first two screens reuse the current scoring response. All 24 original blanks now have server-side editorial explanations, shown under Why this answer for correct and incorrect responses alike. Type displays missCategory on wrong answers and is empty on correct answers. Exact-answer scoring remains unchanged. Browser pattern aggregation uses the server’s ordered §5 `missCategory` classification of the actual submitted suffix. Tags matching either displayed Pattern or Possible pattern card are green; other mistake tags are grey. errorCategory remains internal data for drills and coverage. Existing localStorage records are not migrated. Each built-in drill has five items; no answer metadata is added to public passage responses.
- Switching passages starts a fresh attempt; cross-device history is outside this change.

### Decisions confirmed during implementation

- Retries replace pattern evidence for that passage; attempt history is retained for Progress. A perfect drill clears earlier active evidence for its category without deleting historical scores.
- Initial offer: **US$5/month**; annual pricing is undecided. v0.2 collects interest only, without charging.
- Waitlist emails are stored in a small table in the existing Postgres database.

- Targeted practice shows one sentence at a time. Checking an item returns only that item’s feedback; final grading uses all five answers. Untouched legacy seed drills are upgraded to the five-item editorial catalog at read time while keeping existing IDs. Custom database content is preserved and a custom drill with fewer than five items is unavailable until completed.
| 2026-12-23 | The three learner passages are replaced by new originals (*Life on the tidal flats*, *Why songs get stuck in your head*, *Telling time with water*) built from the construction rules in §4: 10 blanks instead of 8, on every other word. The first three stay in the database but are no longer shown | Practice should feel like the TOEFL task without copying or rewording real questions. Still three passages, so the v0.2 scope is unchanged |
| 2026-12-28 | 30 more original passages (32 in total): 24 cover the collection's 8 topics, three each, and reuse its common blank words. The free limit stays at 2 | Owner wants practice close to the real task; approved by the owner on 2026-12-28 |
| 2026-12-28 | Every blank must have a single answer that grammar and logic can give. *Telling time with water* is no longer shown, because "used th__" allowed both *them* and *this* | Learners shouldn't lose points for a reasonable answer |
| 2026-12-28 | Exception to the single-answer rule: a blank the collection uses in the same way stays | Practice should match the real task; only ambiguity caused by our own writing needs fixing |
| 2026-12-28 | Drills are built from the learner's actual missed blanks instead of five fixed sentences per category | A missed adverb used to get noun practice, and a missed plural got verb practice |
| 2026-12-28 | The practice menu groups passages by 8 topics and shows no finished counts or scores | A list of 32 is too long to scan, and learners redo passages many times |
| 2026-12-28 | Learners can pause or restart the practice clock. The passage stays visible while paused, and paused time is left out of the results | Practice without pressure; the clock is a guide, not a test condition |
| 2026-12-28 | The pattern card names one passage when every miss came from it, and the drill button sits directly under the sentence | "Across recent passages" was wrong after one passage; the gap above the button was too large on a phone |
| 2026-12-28 | Follow-up drills rebuilt as optional groups of five, split into "missed the form" and "misspelled it", with grammar labels under the words | Drills repeated, practised unrelated words and ignored what the learner typed; long explanations were hard to read |
| 2026-12-28 | Mistakes are named by five groups with 23 specific types inside, on results, Progress and drills; patterns and clearing work per type | "Word retrieval" didn't tell learners what to fix, and 23 types alone were too many to take in |
| 2026-12-28 | Progress actions are buttons, replacing the 2026-09-29 text links: green primary, white secondary with a gray border, as in the visual standard. | The owner wants the visual standard followed; the page is now where learners pick what to practise |
| 2026-12-28 | Homepage FAQ leads with what makes the product different, then the format, free offer, price, phone use and data. Every claim must be true today: no score promises, testimonials or "real TOEFL questions", and the ETS line stays | Sell the product and build trust without overclaiming |
| 2026-12-28 | The green and white button standard applies to every page, and the tabs use a green underline. This replaces the pencil-outline buttons of 2026-11-11 | One written standard for all pages |
| 2026-12-28 | The owner can read waitlist emails at `/admin/waitlist`, behind the admin secret | To contact learners later |
| 2026-12-28 | After the 2 free passages, the button shows US$5/month. Only after the click does the email page say that nothing is charged and that leaving an email opens every passage free, in that browser, as a seed user. The free unlock is not mentioned earlier. The email is not verified | Shows who is willing to continue at that price, while testers can keep using the product. Usage is counted as in the next row |
| 2026-12-28 | Usage funnel at `/admin/waitlist`: opened practice → 1 passage → 2 passages → saw the price → clicked → left an email → 3rd passage, plus drills finished. Each step counts once per browser and only after the steps before it. Only totals are stored (`usage_totals`). A browser that opens the owner page is no longer counted | The learner test is about whether people use the product and where they stop |
| 2026-12-28 | Progress redesigned around the five groups and one next step; the drill chart stays, one highlighted type at a time | The old page repeated itself and had a crowded table |

## 11. Open questions

- Future pricing: annual option and market-specific tiers remain undecided; the current offer is US$5/month.
- Free tier: 2 passages for now (configurable). Revisit after the ads test.
- Where to find the 5 v0.2 test learners in Korea, Japan and Europe?
- Which merchant of record accepts sellers based in China?

### Diagnosis implementation details (2026-09-29)

- `classifyAnswer(blank, submitted)` receives missing letters, trims/case-folds them, and prepends the visible prefix. Correct returns null; an empty suffix is Word retrieval. No full-word/suffix guessing.
- A checked-in `word-list@4.1.0` dictionary (MIT, 274,137 entries) implements the real-word gate, with `a` and `i` added in code. It is loaded only on the server, including in production. No network or AI classification.
- Explicit POS families cover all 24 seed blanks and the §5 examples. Inflection uses the actual answer’s grammatical base, separately from a derivational source lemma (e.g. consolidate → consolidation). Known nonword stem-plus-ending forms follow ending-aware rules; `studyed` is Grammar ending, while `studyies` is Word retrieval (two edits in a three-letter ending). `larging` for `largely` is Word form.
- Ambiguous words are compared in the target’s part of speech. Same-family, same-POS real alternatives such as relation/relationship or careless/careful fall through to Context / meaning. Rare dictionary entries also reach Context / meaning; no hidden exception list is applied. These limitations and exact browser inputs are in `docs/learner-flow.md`.
- All seed metadata is explicit. Rerunning the existing seed command repairs only exact original metadata fingerprints, leaving admin edits and all passage text/answers intact. No schema or localStorage migration.
