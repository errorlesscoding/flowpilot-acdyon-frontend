import { features } from '../../data/features'
import { ScrollReveal } from '../ScrollReveal'

function PlanningVisual() {
  return (
    <div className="mt-4 space-y-1.5" aria-hidden="true">
      {['Discovery', 'Design', 'Build', 'Launch'].map((step, i) => (
        <div
          key={step}
          className="flex items-center gap-2 rounded-md border border-border bg-white px-2.5 py-1.5"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold text-brand-600 bg-brand-50">
            {i + 1}
          </span>
          <span className="text-xs text-ink">{step}</span>
          {i < 3 && (
            <span className="ml-auto h-px w-4 bg-border" />
          )}
        </div>
      ))}
    </div>
  )
}

function PrioritiesVisual() {
  return (
    <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
      {[
        { label: 'High', active: true },
        { label: 'Medium', active: false },
        { label: 'Low', active: false },
      ].map((p) => (
        <span
          key={p.label}
          className={
            p.active
              ? 'rounded-md bg-rose-100 px-2 py-1 text-[10px] font-semibold text-rose-700 ring-2 ring-rose-300'
              : 'rounded-md bg-slate-100 px-2 py-1 text-[10px] text-slate-500'
          }
        >
          {p.label}
        </span>
      ))}
    </div>
  )
}

function ProgressVisual() {
  return (
    <div className="mt-4" aria-hidden="true">
      <div className="flex items-end gap-1 h-12">
        {[40, 65, 50, 80, 72, 90].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-brand-200"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <p className="mt-2 text-[10px] text-ink-muted">Project health — demo view</p>
    </div>
  )
}

function WorkspaceVisual() {
  return (
    <div className="mt-4 flex -space-x-2" aria-hidden="true">
      {['AM', 'JK', 'SR', 'LP'].map((initials, i) => (
        <span
          key={initials}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-200 text-[9px] font-semibold text-slate-600"
          style={{ zIndex: 4 - i }}
        >
          {initials}
        </span>
      ))}
      <span className="ml-3 self-center text-[10px] text-ink-muted">Shared context</span>
    </div>
  )
}

const visuals = {
  planning: PlanningVisual,
  priorities: PrioritiesVisual,
  progress: ProgressVisual,
  workspace: WorkspaceVisual,
}

export function ProductShowcase() {
  return (
    <section id="features" className="border-t border-border bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Everything your team needs to move work forward.
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Purpose-built tools that reduce coordination overhead without adding
            process bloat.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const Visual = visuals[feature.variant]

            return (
              <ScrollReveal
                key={feature.id}
                delay={index * 0.08}
              >
                <article className="group h-full rounded-xl border border-border bg-surface p-5 transition-shadow hover:shadow-md sm:p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-100">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {feature.description}
                  </p>
                  <Visual />
                </article>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
