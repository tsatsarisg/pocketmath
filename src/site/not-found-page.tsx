import Link from 'next/link'

/** One page for every wrong address, so it speaks both languages. */
export function NotFoundPage() {
  return (
    <div className="space-y-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Η σελίδα δεν βρέθηκε</h1>
      <Link href="/" className="text-link">
        Άνοιξε τον υπολογιστή
      </Link>
      <div lang="en">
        <p className="text-lg font-semibold">Page not found</p>
        <Link href="/en" className="text-link">
          Open the calculator
        </Link>
      </div>
    </div>
  )
}
