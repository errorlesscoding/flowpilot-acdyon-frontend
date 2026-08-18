import { cn } from '../../lib/cn'

const statusStyles = {
  'In Progress': 'bg-amber-50 text-amber-800 border-amber-200',
  Review: 'bg-sky-50 text-sky-800 border-sky-200',
  Done: 'bg-emerald-50 text-emerald-800 border-emerald-200',
} as const

const priorityStyles = {
  High: 'bg-rose-50 text-rose-700',
  Medium: 'bg-slate-100 text-slate-600',
  Low: 'bg-slate-50 text-slate-500',
} as const

type StatusBadgeProps = {
  status: keyof typeof statusStyles
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium',
        statusStyles[status],
        className,
      )}
    >
      <span className="sr-only">Status: </span>
      {status}
    </span>
  )
}

type PriorityBadgeProps = {
  priority: keyof typeof priorityStyles
  className?: string
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
        priorityStyles[priority],
        className,
      )}
    >
      <span className="sr-only">Priority: </span>
      {priority}
    </span>
  )
}
