import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Circle,
  LayoutGrid,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { useState } from 'react'
import {
  dashboardProject,
  dashboardTasks,
  sidebarProjects,
} from '../../data/dashboard'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/cn'
import { PriorityBadge, StatusBadge } from '../ui/Badge'

export function HeroDashboard() {
  const [activeTaskId, setActiveTaskId] = useState(dashboardTasks[0].id)
  const reducedMotion = useReducedMotion()
  const activeTask =
    dashboardTasks.find((t) => t.id === activeTaskId) ?? dashboardTasks[0]

  return (
    <div
      className="relative mx-auto w-full max-w-5xl"
      aria-label="FlowPilot product preview (demo data)"
    >
      <div className="absolute -inset-4 rounded-2xl bg-gradient-to-b from-brand-100/40 to-transparent blur-2xl" aria-hidden="true" />

      <div className="relative overflow-hidden rounded-xl border border-border bg-white shadow-xl shadow-slate-200/60">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-border bg-slate-50/80 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          </div>
          <span className="ml-2 text-xs text-ink-muted">flowpilot.app — demo</span>
        </div>

        <div className="flex min-h-[320px] flex-col sm:min-h-[380px] lg:min-h-[420px] lg:flex-row">
          {/* Sidebar */}
          <aside className="hidden w-44 shrink-0 border-r border-border bg-slate-50/50 p-3 lg:block">
            <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Projects
            </p>
            <ul className="space-y-0.5">
              {sidebarProjects.map((project) => (
                <li key={project.name}>
                  <button
                    type="button"
                    className={cn(
                      'flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs transition-colors',
                      project.active
                        ? 'bg-white font-medium text-ink shadow-sm'
                        : 'text-ink-muted hover:bg-white/60',
                    )}
                  >
                    <span className="truncate">{project.name}</span>
                    <span className="text-[10px] text-ink-muted">{project.count}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-lg border border-dashed border-border p-2">
              <LayoutGrid className="mb-1 h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              <p className="text-[10px] text-ink-muted">+ New project</p>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-ink">{dashboardProject}</h3>
                <p className="text-[11px] text-ink-muted">4 active tasks · demo workspace</p>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-slate-50 px-2.5 py-1">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span className="text-[11px] font-medium text-ink">68% weekly</span>
              </div>
            </div>

            <div className="grid flex-1 gap-3 lg:grid-cols-[1fr_180px]">
              {/* Task list */}
              <ul className="space-y-1.5" role="list">
                {dashboardTasks.map((task) => {
                  const isActive = task.id === activeTaskId
                  return (
                    <li key={task.id}>
                      <motion.button
                        type="button"
                        layout={!reducedMotion}
                        onClick={() => setActiveTaskId(task.id)}
                        className={cn(
                          'flex w-full items-start gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors',
                          isActive
                            ? 'border-brand-200 bg-brand-50/60 shadow-sm'
                            : 'border-border bg-white hover:border-slate-300 hover:bg-slate-50/50',
                        )}
                        aria-pressed={isActive}
                      >
                        {task.status === 'Done' ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="mt-0.5 h-4 w-4 shrink-0 text-slate-300"
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-ink sm:text-sm">
                            {task.title}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <StatusBadge status={task.status} />
                            <PriorityBadge priority={task.priority} />
                          </div>
                        </div>
                      </motion.button>
                    </li>
                  )
                })}
              </ul>

              {/* Mobile AI insight */}
              <motion.div
                key={`mobile-${activeTask.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-lg border border-brand-100 bg-brand-50/60 p-3 lg:hidden"
              >
                <div className="mb-1 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                    AI suggestion
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-ink-muted">
                  {activeTask.status === 'Done'
                    ? 'Task complete. Consider archiving or using as a template.'
                    : activeTask.priority === 'High'
                      ? 'High priority — focus here first.'
                      : 'On track. Review after higher-priority items.'}
                </p>
              </motion.div>

              {/* Desktop sidebar panels */}
              <div className="hidden flex-col gap-2 lg:flex">
                <motion.div
                  key={activeTask.id}
                  initial={reducedMotion ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-lg border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-3"
                >
                  <div className="mb-2 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                      AI suggestion
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-ink-muted">
                    {activeTask.status === 'Done'
                      ? 'Task complete. Consider archiving or using as a template.'
                      : activeTask.priority === 'High'
                        ? 'High priority — this may block downstream work. Focus here first.'
                        : 'On track. Review after higher-priority items are cleared.'}
                  </p>
                </motion.div>

                <div className="rounded-lg border border-border bg-white p-3">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                    This week
                  </p>
                  <div className="space-y-2">
                    {[
                      { label: 'Completed', value: 68, color: 'bg-emerald-500' },
                      { label: 'In review', value: 22, color: 'bg-sky-400' },
                      { label: 'Blocked', value: 10, color: 'bg-amber-400' },
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div className="mb-0.5 flex justify-between text-[10px]">
                          <span className="text-ink-muted">{bar.label}</span>
                          <span className="font-medium text-ink">{bar.value}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={cn('h-full rounded-full', bar.color)}
                            style={{ width: `${bar.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
