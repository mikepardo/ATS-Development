'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { JobKanbanBoard } from '@/components/jobs/job-kanban-board'

// Mock data - in production, this would come from the API
const mockJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    status: 'OPEN' as const,
    priority: 'HIGH' as const,
    department: { name: 'Engineering' },
    location: { name: 'San Francisco, CA' },
    openings: 2,
    filled: 0,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    _count: { applications: 45 },
  },
  {
    id: '2',
    title: 'Product Manager',
    status: 'OPEN' as const,
    priority: 'URGENT' as const,
    department: { name: 'Product' },
    location: { name: 'Remote' },
    openings: 1,
    filled: 0,
    createdAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
    _count: { applications: 89 },
  },
  {
    id: '3',
    title: 'UX Designer',
    status: 'DRAFT' as const,
    priority: 'MEDIUM' as const,
    department: { name: 'Design' },
    location: { name: 'New York, NY' },
    openings: 1,
    filled: 0,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    _count: { applications: 0 },
  },
  {
    id: '4',
    title: 'DevOps Engineer',
    status: 'OPEN' as const,
    priority: 'HIGH' as const,
    department: { name: 'Engineering' },
    location: { name: 'Remote' },
    openings: 1,
    filled: 0,
    createdAt: new Date(Date.now() - 65 * 24 * 60 * 60 * 1000).toISOString(),
    _count: { applications: 23 },
  },
  {
    id: '5',
    title: 'Marketing Manager',
    status: 'ON_HOLD' as const,
    priority: 'LOW' as const,
    department: { name: 'Marketing' },
    location: { name: 'Remote' },
    openings: 1,
    filled: 0,
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    _count: { applications: 34 },
  },
  {
    id: '6',
    title: 'Sales Representative',
    status: 'CLOSED' as const,
    priority: 'MEDIUM' as const,
    department: { name: 'Sales' },
    location: { name: 'Boston, MA' },
    openings: 2,
    filled: 2,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
    _count: { applications: 67 },
  },
]

export default function PositionsPage() {
  const [view, setView] = useState<'kanban' | 'list'>('kanban')
  const [selectedJobs, setSelectedJobs] = useState<string[]>([])

  const openJobs = mockJobs.filter((j) => j.status === 'OPEN')
  const avgDaysOpen =
    openJobs.reduce((acc, job) => {
      const days = Math.floor(
        (Date.now() - new Date(job.createdAt).getTime()) / (1000 * 60 * 60 * 24)
      )
      return acc + days
    }, 0) / (openJobs.length || 1)

  const criticalPositions = openJobs.filter((j) => {
    const days = Math.floor(
      (Date.now() - new Date(j.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    )
    return days > 60
  })

  const urgentPositions = mockJobs.filter((j) => j.priority === 'URGENT')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Open Positions</h2>
          <p className="text-muted-foreground">
            Track and manage all your open positions
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={view === 'kanban' ? 'default' : 'outline'}
            onClick={() => setView('kanban')}
          >
            Kanban
          </Button>
          <Button
            variant={view === 'list' ? 'default' : 'outline'}
            onClick={() => setView('list')}
          >
            List
          </Button>
          <Button onClick={() => (window.location.href = '/dashboard/jobs/new')}>
            New Position
          </Button>
        </div>
      </div>

      {/* Metrics Dashboard */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Positions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openJobs.length}</div>
            <p className="text-xs text-muted-foreground">
              {mockJobs.filter((j) => j.status === 'DRAFT').length} in draft
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Days Open</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(avgDaysOpen)}</div>
            <p className="text-xs text-muted-foreground">
              Across all open positions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {criticalPositions.length}
            </div>
            <p className="text-xs text-muted-foreground">Open &gt; 60 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgent Priority</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {urgentPositions.length}
            </div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Position Aging Alerts */}
      {criticalPositions.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-900 flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              Position Aging Alert
            </CardTitle>
            <CardDescription className="text-red-800">
              {criticalPositions.length} position(s) have been open for more than
              60 days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {criticalPositions.map((job) => {
                const days = Math.floor(
                  (Date.now() - new Date(job.createdAt).getTime()) /
                    (1000 * 60 * 60 * 24)
                )
                return (
                  <div
                    key={job.id}
                    className="flex items-center justify-between p-3 bg-white rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{job.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {job.department?.name} • {job._count.applications}{' '}
                        applications
                      </p>
                    </div>
                    <Badge variant="destructive">{days} days</Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Priority Matrix */}
      <Card>
        <CardHeader>
          <CardTitle>Position Priority Matrix</CardTitle>
          <CardDescription>
            Positions by priority and department
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-5 gap-2 text-xs font-medium text-muted-foreground">
              <div>Department</div>
              <div className="text-center">Low</div>
              <div className="text-center">Medium</div>
              <div className="text-center">High</div>
              <div className="text-center">Urgent</div>
            </div>

            {['Engineering', 'Product', 'Design', 'Marketing', 'Sales'].map(
              (dept) => {
                const deptJobs = mockJobs.filter(
                  (j) => j.department?.name === dept && j.status === 'OPEN'
                )
                return (
                  <div
                    key={dept}
                    className="grid grid-cols-5 gap-2 items-center py-2 border-b"
                  >
                    <div className="font-medium text-sm">{dept}</div>
                    <div className="text-center">
                      <Badge variant="secondary">
                        {deptJobs.filter((j) => j.priority === 'LOW').length}
                      </Badge>
                    </div>
                    <div className="text-center">
                      <Badge variant="secondary">
                        {deptJobs.filter((j) => j.priority === 'MEDIUM').length}
                      </Badge>
                    </div>
                    <div className="text-center">
                      <Badge variant="warning">
                        {deptJobs.filter((j) => j.priority === 'HIGH').length}
                      </Badge>
                    </div>
                    <div className="text-center">
                      <Badge variant="destructive">
                        {deptJobs.filter((j) => j.priority === 'URGENT').length}
                      </Badge>
                    </div>
                  </div>
                )
              }
            )}
          </div>
        </CardContent>
      </Card>

      {/* Filters and Search */}
      <div className="flex gap-4 items-center">
        <Input placeholder="Search positions..." className="max-w-sm" />
        <Button variant="outline">Filter by Department</Button>
        <Button variant="outline">Filter by Priority</Button>
        {selectedJobs.length > 0 && (
          <div className="flex gap-2 ml-auto">
            <Button variant="outline" size="sm">
              Close Selected ({selectedJobs.length})
            </Button>
            <Button variant="outline" size="sm">
              Archive Selected
            </Button>
          </div>
        )}
      </div>

      {/* Kanban Board or List View */}
      {view === 'kanban' ? (
        <JobKanbanBoard initialJobs={mockJobs} />
      ) : (
        <div className="grid gap-4">
          {mockJobs.map((job) => {
            const days = Math.floor(
              (Date.now() - new Date(job.createdAt).getTime()) /
                (1000 * 60 * 60 * 24)
            )
            return (
              <Card key={job.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{job.title}</h3>
                        <Badge
                          variant={
                            job.status === 'OPEN'
                              ? 'success'
                              : job.status === 'DRAFT'
                              ? 'secondary'
                              : job.status === 'ON_HOLD'
                              ? 'warning'
                              : 'default'
                          }
                        >
                          {job.status}
                        </Badge>
                        <Badge
                          variant={
                            job.priority === 'URGENT'
                              ? 'destructive'
                              : job.priority === 'HIGH'
                              ? 'warning'
                              : 'secondary'
                          }
                        >
                          {job.priority}
                        </Badge>
                        {days > 60 && (
                          <Badge variant="destructive">{days} days</Badge>
                        )}
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{job.department?.name}</span>
                        <span>{job.location?.name}</span>
                        <span>{job._count.applications} applications</span>
                        <span>
                          {job.filled}/{job.openings} filled
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
