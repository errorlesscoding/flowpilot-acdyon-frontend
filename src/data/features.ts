import { Layers, Target, TrendingUp, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type Feature = {
  id: string
  icon: LucideIcon
  title: string
  description: string
  variant: 'planning' | 'priorities' | 'progress' | 'workspace'
}

export const features: Feature[] = [
  {
    id: 'planning',
    icon: Layers,
    title: 'Focused Planning',
    description: 'Turn large projects into clear, manageable work.',
    variant: 'planning',
  },
  {
    id: 'priorities',
    icon: Target,
    title: 'Smart Priorities',
    description: 'Surface the work that deserves attention next.',
    variant: 'priorities',
  },
  {
    id: 'progress',
    icon: TrendingUp,
    title: 'Progress Without Noise',
    description: 'See project health without unnecessary reporting overhead.',
    variant: 'progress',
  },
  {
    id: 'workspace',
    icon: Users,
    title: 'One Shared Workspace',
    description: 'Keep tasks, context and decisions together.',
    variant: 'workspace',
  },
]
