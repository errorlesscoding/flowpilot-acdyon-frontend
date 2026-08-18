import { useCallback, useEffect, useState } from 'react'
import { cn } from '../../lib/cn'

type LogoProps = {
  className?: string
  showWordmark?: boolean
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  const [easterEgg, setEasterEgg] = useState(false)

  const triggerEasterEgg = useCallback(() => {
    setEasterEgg(true)
    window.setTimeout(() => setEasterEgg(false), 2400)
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'f' && e.shiftKey && e.altKey) {
        triggerEasterEgg()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [triggerEasterEgg])

  return (
    <a
      href="#"
      className={cn('group relative inline-flex items-center gap-2.5', className)}
      aria-label="FlowPilot home"
      onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      onDoubleClick={triggerEasterEgg}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 shadow-sm shadow-brand-600/25 transition-transform duration-200 group-hover:scale-105">
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 9h3.5l1.2 3.5 2.3-7 1.2 3.5H15"
            stroke="white"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-base font-semibold tracking-tight text-ink">
          FlowPilot
        </span>
      )}
      {easterEgg && (
        <span
          role="status"
          className="absolute -bottom-7 left-0 whitespace-nowrap rounded-md bg-ink px-2 py-0.5 text-[10px] font-medium text-white opacity-90"
        >
          Clear path unlocked ✦
        </span>
      )}
    </a>
  )
}
