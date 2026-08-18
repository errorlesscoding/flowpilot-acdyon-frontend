export type DashboardTask = {
  id: string
  title: string
  status: 'In Progress' | 'Review' | 'Done'
  priority: 'High' | 'Medium' | 'Low'
}

export const dashboardProject = 'Website Redesign'

export const dashboardTasks: DashboardTask[] = [
  {
    id: '1',
    title: 'Finalize homepage structure',
    status: 'In Progress',
    priority: 'High',
  },
  {
    id: '2',
    title: 'Review mobile experience',
    status: 'Review',
    priority: 'Medium',
  },
  {
    id: '3',
    title: 'Prepare launch checklist',
    status: 'Done',
    priority: 'High',
  },
  {
    id: '4',
    title: 'QA responsive layout',
    status: 'In Progress',
    priority: 'Medium',
  },
]

export const sidebarProjects = [
  { name: 'Website Redesign', active: true, count: 4 },
  { name: 'Q3 Roadmap', active: false, count: 12 },
  { name: 'Client Onboarding', active: false, count: 6 },
]
