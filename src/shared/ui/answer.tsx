import { CircleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

interface AnswerProps {
  label: string
  amount: string
  /** Not in green, because nothing is left. */
  loss?: boolean
  note?: string | undefined
  /** A control beside the label. */
  action?: ReactNode
}

/** The number people came for. */
export function Answer({ label, amount, loss = false, note, action }: AnswerProps) {
  return (
    <div className="answer" data-loss={loss || undefined}>
      <div className="answer-top">
        <p>{label}</p>
        {action}
      </div>
      <p className="answer-amount">{amount}</p>
      {note !== undefined && <p className="answer-note">{note}</p>}
    </div>
  )
}

/** The place of the answer while there is none, with what to do about it. */
export function NoAnswer({ label, message, invalid }: { label: string; message: string; invalid: boolean }) {
  return (
    <div className="answer" data-empty="">
      <div className="answer-top">
        <p>{label}</p>
      </div>
      <p className="answer-message">
        {invalid && <CircleAlert aria-hidden="true" />}
        {message}
      </p>
    </div>
  )
}
