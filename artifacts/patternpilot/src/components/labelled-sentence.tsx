import type { SentencePart } from "@workspace/api-client-react";

/** The checked sentence, with grammar labels under the clue and the answer. */
export function LabelledSentence({
  parts,
  wrongAnswer,
}: {
  parts: SentencePart[];
  /** What the learner wrote, shown crossed out. Empty when correct. */
  wrongAnswer?: string;
}) {
  return (
    <>
      {parts.map((part, index) => {
        const previous = parts[index - 1];
        const next = parts[index + 1];
        // Punctuation after a labelled word stays with it at a line break.
        const own = (text: string) => text.match(/^[.,?!’]+/)?.[0] ?? "";
        const trailing = part.role && next && !next.role ? own(next.text) : "";
        const text =
          previous?.role && !part.role
            ? part.text.slice(own(part.text).length)
            : part.text;
        if (!part.role) return <span key={index}>{text}</span>;
        return (
          <span key={index}>
            {part.role === "answer" && wrongAnswer && (
              <>
                <del>{wrongAnswer}</del>{" "}
              </>
            )}
            <span className={`drill-word is-${part.role}`}>
              <span>
                <span className="drill-word-text">{text}</span>
                {trailing}
              </span>
              {part.label && (
                <span className="drill-word-label">{part.label}</span>
              )}
            </span>
          </span>
        );
      })}
    </>
  );
}
