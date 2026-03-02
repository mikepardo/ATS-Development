'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { calculateDaysOpen, getDaysOpenColor } from '@/lib/utils'

type Job = {
  id: string
  title: string
  status: 'DRAFT' | 'OPEN' | 'ON_HOLD' | 'CLOSED' | 'CANCELLED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  department?: { name: string }
  location?: { name: string }
  openings: number
  filled: number
  createdAt: Date | string
  _count?: {
    applications: number
  }
}

export function JobKanbanCard({
  job,
  isDragging = false,
}: {
  job: Job
  isDragging?: boolean
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: job.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.5 : 1,
  }

  const daysOpen = calculateDaysOpen(job.createdAt)
  const daysOpenColorClass = getDaysOpenColor(daysOpen)

  const priorityColors = {
    LOW: 'bg-gray-100 text-gray-800',
    MEDIUM: 'bg-blue-100 text-blue-800',
    HIGH: 'bg-orange-100 text-orange-800',
    URGENT: 'bg-red-100 text-red-800',
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Card
        className={`cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow ${
          isDragging ? 'shadow-lg' : ''
        }`}
      >
        <CardContent className="p-4 space-y-3">
          <div>
            <h4 className="font-semibold text-sm mb-1">{job.title}</h4>
            {job.department && (
              <p className="text-xs text-muted-foreground">
                {job.department.name}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-1">
            <Badge
              variant="secondary"
              className={`text-xs ${priorityColors[job.priority]}`}
            >
              {job.priority}
            </Badge>
            <Badge variant="secondary" className={`text-xs ${daysOpenColorClass}`}>
              {daysOpen}d open
            </Badge>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{job._count?.applications || 0} applicants</span>
            <span>
              {job.filled}/{job.openings} filled
            </span>
          </div>

          {job.location && (
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {job.location.name}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
