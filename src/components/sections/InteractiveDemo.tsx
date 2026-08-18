import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Sparkles, User } from 'lucide-react'
import { useState } from 'react'
import { demoTasks } from '../../data/demoTasks'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/cn'
import { ScrollReveal } from '../ScrollReveal'
import { PriorityBadge, StatusBadge } from '../ui/Badge'

export function InteractiveDemo() {
  const [selectedId, setSelectedId] = useState(demoTasks[0].id)
  const reducedMotion = useReducedMotion()
  const selected = demoTasks.find((t) => t.id === selectedId) ?? demoTasks[0]

  return (
    <section id="demo" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Plan your next move
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Select a task to see how FlowPilot surfaces context, priority, and
            next steps — interactive demo with sample data.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-8">
            {/* Task cards */}
            <div
              className="flex flex-col gap-2 sm:flex-row lg:flex-col"
              role="tablist"
              aria-label="Demo tasks"
            >
              {demoTasks.map((task) => {
                const isSelected = task.id === selectedId
                return (
                  <button
                    key={task.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="task-detail-panel"
                    id={`tab-${task.id}`}
                    onClick={() => setSelectedId(task.id)}
                    className={cn(
                      'rounded-xl border px-4 py-3.5 text-left transition-all duration-200',
                      isSelected
                        ? 'border-brand-300 bg-brand-50 shadow-sm ring-1 ring-brand-200'
                        : 'border-border bg-white hover:border-slate-300 hover:bg-slate-50',
                    )}
                  >
                    <p className="text-sm font-medium text-ink">{task.title}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <StatusBadge status={task.status} />
                      <PriorityBadge priority={task.priority} />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Details panel */}
            <div
              id="task-detail-panel"
              role="tabpanel"
              aria-labelledby={`tab-${selected.id}`}
              className="rounded-xl border border-border bg-white p-5 shadow-sm sm:p-6"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-semibold text-ink">{selected.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {selected.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-ink-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-4 w-4" aria-hidden="true" />
                      {selected.assignee}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      Due {selected.dueDate}
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                      Subtasks
                    </p>
                    <ul className="mt-2 space-y-2">
                      {selected.subtasks.map((sub) => (
                        <li
                          key={sub.label}
                          className="flex items-center gap-2 text-sm text-ink"
                        >
                          <span
                            className={cn(
                              'flex h-4 w-4 items-center justify-center rounded border text-[10px]',
                              sub.done
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                                : 'border-border bg-white',
                            )}
                            aria-hidden="true"
                          >
                            {sub.done ? '✓' : ''}
                          </span>
                          <span className={sub.done ? 'text-ink-muted line-through' : ''}>
                            {sub.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 rounded-lg border border-brand-100 bg-brand-50/50 p-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-brand-600" aria-hidden="true" />
                      <span className="text-xs font-semibold text-brand-700">
                        AI insight
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {selected.aiNote}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
