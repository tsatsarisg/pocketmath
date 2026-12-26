import { type ReactNode, useId } from 'react'

interface WorksheetProps {
  /** The heading of each part, for screen readers. The fields and the result already say it on the screen. */
  titles: { question: string; answer: string }
  question: ReactNode
  answer: ReactNode
  details: ReactNode
}

/** A question, its answer right below, and the finer details last. On wide screens the answer stays beside them. */
export function Worksheet({ titles, question, answer, details }: WorksheetProps) {
  const id = useId()
  return (
    <div className="worksheet card">
      <section aria-labelledby={`${id}-question`} className="worksheet-question">
        <h2 id={`${id}-question`} className="sr-only">
          {titles.question}
        </h2>
        {question}
      </section>
      <section aria-labelledby={`${id}-answer`} className="worksheet-answer">
        <h2 id={`${id}-answer`} className="sr-only">
          {titles.answer}
        </h2>
        {answer}
      </section>
      <div className="worksheet-details">{details}</div>
    </div>
  )
}
