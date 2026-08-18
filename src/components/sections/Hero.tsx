import { ArrowRight, Play } from 'lucide-react'
import { Button } from '../ui/Button'
import { SectionLabel } from '../ui/SectionLabel'
import { HeroDashboard } from './HeroDashboard'

export function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="product"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.12),transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>AI-assisted team workflow</SectionLabel>

          <h1 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[3.25rem] lg:leading-[1.1]">
            Turn scattered work into a clear path forward.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            FlowPilot brings projects, priorities, and progress into one focused
            workspace — so your team knows what matters next.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => scrollTo('#cta')}
            >
              Start Building
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => scrollTo('#demo')}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              See How It Works
            </Button>
          </div>

          <p className="mt-6 text-sm text-ink-muted">
            Designed for teams that want less coordination overhead and more focused
            work.
          </p>
        </div>

        <div className="mt-12 sm:mt-16">
          <HeroDashboard />
        </div>
      </div>
    </section>
  )
}
