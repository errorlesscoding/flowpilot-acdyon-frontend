import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { ScrollReveal } from '../ScrollReveal'

export function FinalCTA() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="cta" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-ink px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_50%_120%,rgba(99,102,241,0.25),transparent)]"
              aria-hidden="true"
            />

            <div className="relative">
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Give your team a clearer next step.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-slate-400">
                Bring your projects, priorities, and progress into one focused
                workspace.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="w-full bg-white text-ink hover:bg-slate-100 sm:w-auto"
                  onClick={() => scrollTo('#product')}
                >
                  Start Building
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full border-slate-600 bg-transparent text-white hover:bg-white/10 sm:w-auto"
                  onClick={() => scrollTo('#demo')}
                >
                  Explore the Product
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
