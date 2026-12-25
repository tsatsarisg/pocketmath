import { clsx } from 'clsx'

interface StatCardProps {
  label: string
  amount: string
  note: string
  /** The answer people came for, so it is larger and in colour. */
  main?: boolean
}

export function StatCard({ label, amount, note, main = false }: StatCardProps) {
  return (
    <div
      className={clsx(
        'min-w-0 rounded-field',
        main ? 'stat-main col-span-full p-5 text-good' : 'bg-tint p-4 text-muted',
      )}
    >
      <p className="text-sm leading-snug font-medium">{label}</p>
      <p
        className={clsx(
          'mt-1 leading-tight font-semibold tracking-tight wrap-anywhere tabular-nums',
          main ? 'text-[clamp(2.25rem,9vw,3.25rem)] font-bold' : 'text-xl text-ink',
        )}
      >
        {amount}
      </p>
      <p className="mt-1 text-xs">{note}</p>
    </div>
  )
}
