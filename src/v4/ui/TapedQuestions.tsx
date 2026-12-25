import type { CSSProperties } from 'react'

/**
 * Each question is written on a strip of masking tape. Opening it peels the tape into a roll and shows the answer on the
 * fresh paint underneath. It is all CSS ("Taped questions" in v4.css), so it works without script.
 */
export function TapedQuestions({ items }: { items: [question: string, answer: string][] }) {
  return (
    <div className="grid gap-3.5 px-1.5">
      {items.map(([question, answer], i) => (
        <details
          key={question}
          open={i === 0}
          className="taped soft-open"
          style={{ '--lean': ((i * 7) % 5) - 2 } as CSSProperties}
        >
          <summary>
            <span className="taped-text">{question}</span>
            <span aria-hidden className="tape">
              <span className="tape-strip">
                <span className="taped-text">{question}</span>
              </span>
            </span>
            <span aria-hidden className="tape-roll" />
          </summary>
          <p className="taped-answer">{answer}</p>
        </details>
      ))}
    </div>
  )
}
