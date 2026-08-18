import { cn } from '../../lib/cn'

type SectionLabelProps = {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        'mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium tracking-wide text-brand-700 uppercase',
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
      {children}
    </p>
  )
}
