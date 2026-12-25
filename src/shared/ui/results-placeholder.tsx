import { CircleAlert, Wallet } from 'lucide-react'

export function ResultsPlaceholder({ message, invalid }: { message: string; invalid: boolean }) {
  const Icon = invalid ? CircleAlert : Wallet
  return (
    <div className="grid min-h-40 place-content-center justify-items-center gap-3 rounded-field bg-tint px-4 py-6 text-center lg:min-h-56">
      <Icon aria-hidden="true" className={invalid ? 'size-7 text-danger' : 'size-7 text-accent'} />
      <p className="max-w-64 text-sm leading-relaxed text-balance text-muted">{message}</p>
    </div>
  )
}
