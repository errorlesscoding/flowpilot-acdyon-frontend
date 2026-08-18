export type TaskStatus = 'In Progress' | 'Review' | 'Done'
export type TaskPriority = 'High' | 'Medium' | 'Low'

export type DemoTask = {
  id: string
  title: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  dueDate: string
  description: string
  subtasks: { label: string; done: boolean }[]
  aiNote: string
}

export const demoTasks: DemoTask[] = [
  {
    id: 'homepage',
    title: 'Finalize homepage structure',
    status: 'In Progress',
    priority: 'High',
    assignee: 'Alex M.',
    dueDate: 'Aug 22',
    description:
      'Lock in the hero layout, feature grid, and navigation hierarchy before handoff to design review.',
    subtasks: [
      { label: 'Wireframe approval', done: true },
      { label: 'Copy review', done: true },
      { label: 'Responsive breakpoints', done: false },
    ],
    aiNote:
      'This task blocks two downstream items. Consider completing responsive breakpoints today.',
  },
  {
    id: 'mobile',
    title: 'Review mobile experience',
    status: 'Review',
    priority: 'Medium',
    assignee: 'Jordan K.',
    dueDate: 'Aug 24',
    description:
      'Audit touch targets, navigation patterns, and dashboard density on small screens.',
    subtasks: [
      { label: '390px audit', done: true },
      { label: 'Tablet layout check', done: false },
      { label: 'Stakeholder sign-off', done: false },
    ],
    aiNote:
      'Mobile review is 67% complete. Tablet layout is the remaining blocker.',
  },
  {
    id: 'launch',
    title: 'Prepare launch checklist',
    status: 'Done',
    priority: 'High',
    assignee: 'Sam R.',
    dueDate: 'Aug 20',
    description:
      'Document deployment steps, rollback plan, and post-launch monitoring for the redesign.',
    subtasks: [
      { label: 'Deploy runbook', done: true },
      { label: 'Analytics setup', done: true },
      { label: 'Team notification draft', done: true },
    ],
    aiNote: 'All checklist items complete. Ready to archive or use as a template.',
  },
]
