'use client'

import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { calculateDaysOpen, getDaysOpenColor } from '@/lib/utils'
import { JobKanbanCard } from './job-kanban-card'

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

type KanbanColumn = {
  id: string
  title: string
  status: 'DRAFT' | 'OPEN' | 'ON_HOLD' | 'CLOSED' | 'CANCELLED'
  color: string
}

const columns: KanbanColumn[] = [
  { id: 'draft', title: 'Draft', status: 'DRAFT', color: '#6b7280' },
  { id: 'open', title: 'Open', status: 'OPEN', color: '#22c55e' },
  { id: 'on-hold', title: 'On Hold', status: 'ON_HOLD', color: '#eab308' },
  { id: 'closed', title: 'Closed', status: 'CLOSED', color: '#6366f1' },
]

export function JobKanbanBoard({ initialJobs }: { initialJobs: Job[] }) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs)
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeJob = jobs.find((j) => j.id === active.id)
    if (!activeJob) return

    // Check if dragging over a column
    const overColumn = columns.find((c) => c.id === over.id)
    if (overColumn) {
      setJobs((jobs) =>
        jobs.map((j) =>
          j.id === active.id ? { ...j, status: overColumn.status } : j
        )
      )
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null)
    const { active, over } = event
    if (!over) return

    // Update job status on the server
    const activeJob = jobs.find((j) => j.id === active.id)
    if (activeJob) {
      // Here you would make an API call to update the job status
      // fetch(`/api/jobs/${activeJob.id}`, { method: 'PUT', body: JSON.stringify({ status: activeJob.status }) })
    }
  }

  const getJobsByStatus = (status: string) => {
    return jobs.filter((j) => j.status === status)
  }

  const activeJob = activeId ? jobs.find((j) => j.id === activeId) : null

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((column) => {
          const columnJobs = getJobsByStatus(column.status)
          return (
            <div key={column.id} className="flex flex-col">
              <div
                className="mb-4 p-3 rounded-lg"
                style={{ backgroundColor: `${column.color}15` }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{column.title}</h3>
                  <Badge variant="secondary">{columnJobs.length}</Badge>
                </div>
              </div>

              <SortableContext
                items={columnJobs.map((j) => j.id)}
                strategy={verticalListSortingStrategy}
              >
                <div
                  className="flex-1 space-y-3 min-h-[200px] p-2 rounded-lg bg-gray-50"
                  id={column.id}
                >
                  {columnJobs.map((job) => (
                    <JobKanbanCard key={job.id} job={job} />
                  ))}
                </div>
              </SortableContext>
            </div>
          )
        })}
      </div>

      <DragOverlay>
        {activeJob ? <JobKanbanCard job={activeJob} isDragging /> : null}
      </DragOverlay>
    </DndContext>
  )
}
