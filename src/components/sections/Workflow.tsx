import { ArrowRight } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'

const steps = [
  {
    number: '01',
    title: 'Capture',
    description: 'Bring work into one place.',
  },
  {
    number: '02',
    title: 'Prioritize',
    description: 'Understand what needs attention.',
  },
  {
    number: '03',
    title: 'Ship',
    description: 'Move from planning to completion.',
  },
] as const

export function Workflow() {
  return (
    <section id="workflow" className="border-t border-border bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            From idea to shipped — without the busywork.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="relative mt-14">
          {/* Connecting line — desktop */}
          <div
            className="absolute left-[16.67%] right-[16.67%] top-8 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden="true"
          />

          <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {steps.map((step, index) => (
              <li key={step.number} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface shadow-sm">
                  <span className="text-sm font-bold text-brand-600">{step.number}</span>
                </div>

                {index < steps.length - 1 && (
                  <ArrowRight
                    className="absolute -right-4 top-6 hidden h-4 w-4 text-border sm:block lg:hidden"
                    aria-hidden="true"
                  />
                )}

                <h3 className="mt-5 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  )
}
