export function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="max-w-3xl space-y-2 pb-6 sm:pb-8">
      <h1 className="text-[clamp(1.875rem,5vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-balance">
        {title}
      </h1>
      <p className="leading-relaxed text-pretty text-muted">{description}</p>
    </div>
  )
}
