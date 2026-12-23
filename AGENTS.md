# Instructions for AI coding agents

1. **Read [`docs/product.md`](docs/product.md) before making any change.** It is the source of truth for goals, the current milestone, scope, error pattern rules and UI direction.
2. Work only on what the current milestone (§3 in product.md) asks for. **Don't add backend or infrastructure features unless explicitly asked.**
3. Follow the UI direction in product.md §7. Avoid generic "AI SaaS" styling.
4. Never expose correct answers or diagnostic metadata through public APIs. Keep the existing tests passing.
5. If a change involves a product decision, say so, so it can be recorded in the decision log (product.md §10).

When writing passages, drills or diagnosis copy, use [`docs/research/complete-the-words-patterns.md`](docs/research/complete-the-words-patterns.md) as reference: it covers how blanks are placed and which answer patterns recur. Every new passage must follow its §1 construction rules, as decided in product.md §4 and enforced by `pattern-passages.test.ts`. The rest of the note is research, not a product decision.

For running, testing and database operations, see [`README.md`](README.md) and [`docs/step-3-postgres.md`](docs/step-3-postgres.md).
