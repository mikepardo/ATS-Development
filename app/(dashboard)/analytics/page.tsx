'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// Mock data - in production, fetch from API
const mockAnalytics = {
  overview: {
    totalJobs: 24,
    openJobs: 12,
    totalCandidates: 342,
    newCandidates: 67,
    totalApplications: 856,
    newApplications: 145,
    interviewsScheduled: 89,
    upcomingInterviews: 23,
    offersExtended: 15,
    offersAccepted: 12,
    hired: 12,
    avgTimeToHire: 28,
    offerAcceptanceRate: 80,
  },
  pipeline: [
    { status: 'NEW', count: 89 },
    { status: 'IN_REVIEW', count: 145 },
    { status: 'SCREENING', count: 234 },
    { status: 'INTERVIEWING', count: 123 },
    { status: 'OFFER', count: 15 },
    { status: 'HIRED', count: 12 },
    { status: 'REJECTED', count: 238 },
  ],
  sources: [
    { source: 'APPLIED', count: 234 },
    { source: 'LINKEDIN', count: 145 },
    { source: 'REFERRED', count: 89 },
    { source: 'CAREER_SITE', count: 67 },
    { source: 'AGENCY', count: 23 },
  ],
  timeToHireByDepartment: [
    { department: 'Engineering', avgDays: 32 },
    { department: 'Product', avgDays: 24 },
    { department: 'Design', avgDays: 28 },
    { department: 'Sales', avgDays: 21 },
    { department: 'Marketing', avgDays: 26 },
  ],
}

export default function AnalyticsPage() {
  const [timeframe, setTimeframe] = useState<'7' | '30' | '90'>('30')

  const { overview, pipeline, sources, timeToHireByDepartment } = mockAnalytics

  // Calculate funnel conversion rates
  const funnelData = [
    { stage: 'Applications', count: overview.totalApplications, rate: 100 },
    { stage: 'Screening', count: pipeline.find(p => p.status === 'SCREENING')?.count || 0, rate: 27 },
    { stage: 'Interviewing', count: pipeline.find(p => p.status === 'INTERVIEWING')?.count || 0, rate: 14 },
    { stage: 'Offer', count: overview.offersExtended, rate: 2 },
    { stage: 'Hired', count: overview.hired, rate: 1.4 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">
            Comprehensive recruiting metrics and insights
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={timeframe === '7' ? 'default' : 'outline'}
            onClick={() => setTimeframe('7')}
          >
            7 Days
          </Button>
          <Button
            variant={timeframe === '30' ? 'default' : 'outline'}
            onClick={() => setTimeframe('30')}
          >
            30 Days
          </Button>
          <Button
            variant={timeframe === '90' ? 'default' : 'outline'}
            onClick={() => setTimeframe('90')}
          >
            90 Days
          </Button>
        </div>
      </div>

      {/* Executive Overview */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Executive Overview</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Open Positions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overview.openJobs}</div>
              <p className="text-xs text-muted-foreground">
                of {overview.totalJobs} total positions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Candidates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overview.totalCandidates}</div>
              <p className="text-xs text-green-600">
                +{overview.newCandidates} new this period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Time to Hire</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overview.avgTimeToHire} days</div>
              <p className="text-xs text-muted-foreground">
                across all positions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Offer Acceptance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {overview.offerAcceptanceRate}%
              </div>
              <p className="text-xs text-muted-foreground">
                {overview.offersAccepted} of {overview.offersExtended} offers
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Pipeline Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Candidate Pipeline Funnel</CardTitle>
          <CardDescription>
            Conversion rates through each stage of the hiring process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {funnelData.map((item, i) => (
              <div key={item.stage}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{item.stage}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">{item.count}</span>
                    <Badge variant="secondary">{item.rate}%</Badge>
                  </div>
                </div>
                <div className="h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-start px-4 text-white text-sm font-medium transition-all"
                    style={{ width: `${item.rate}%` }}
                  >
                    {item.count > 0 && item.count}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Conversion Rates */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold mb-3 text-blue-900">Key Conversion Rates</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-blue-800">Screen → Interview</p>
                <p className="text-xl font-bold text-blue-900">53%</p>
              </div>
              <div>
                <p className="text-sm text-blue-800">Interview → Offer</p>
                <p className="text-xl font-bold text-blue-900">12%</p>
              </div>
              <div>
                <p className="text-sm text-blue-800">Offer → Hire</p>
                <p className="text-xl font-bold text-blue-900">{overview.offerAcceptanceRate}%</p>
              </div>
              <div>
                <p className="text-sm text-blue-800">Overall</p>
                <p className="text-xl font-bold text-blue-900">1.4%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pipeline by Stage */}
        <Card>
          <CardHeader>
            <CardTitle>Pipeline by Stage</CardTitle>
            <CardDescription>Current distribution of candidates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pipeline
                .filter(p => !['REJECTED', 'WITHDRAWN'].includes(p.status))
                .map((item) => {
                  const total = pipeline.reduce((sum, p) => sum + p.count, 0)
                  const percentage = Math.round((item.count / total) * 100)
                  return (
                    <div key={item.status}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">
                          {item.status.replace('_', ' ')}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {item.count} ({percentage}%)
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
            </div>
          </CardContent>
        </Card>

        {/* Candidate Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Candidate Sources</CardTitle>
            <CardDescription>Where candidates are coming from</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sources.map((item) => {
                const total = sources.reduce((sum, s) => sum + s.count, 0)
                const percentage = Math.round((item.count / total) * 100)
                return (
                  <div key={item.source}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">
                        {item.source.replace('_', ' ')}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {item.count} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Time to Hire by Department */}
      <Card>
        <CardHeader>
          <CardTitle>Time to Hire by Department</CardTitle>
          <CardDescription>
            Average days from application to hire across departments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {timeToHireByDepartment
              .sort((a, b) => b.avgDays - a.avgDays)
              .map((item) => {
                const maxDays = Math.max(...timeToHireByDepartment.map(d => d.avgDays))
                const percentage = (item.avgDays / maxDays) * 100
                const color = item.avgDays > 30 ? 'bg-red-500' : item.avgDays > 25 ? 'bg-amber-500' : 'bg-green-500'
                return (
                  <div key={item.department}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{item.department}</span>
                      <span className="text-sm font-bold">{item.avgDays} days</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${color}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Fastest</p>
                <p className="text-lg font-bold text-green-600">
                  {Math.min(...timeToHireByDepartment.map(d => d.avgDays))} days
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Average</p>
                <p className="text-lg font-bold">
                  {overview.avgTimeToHire} days
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Slowest</p>
                <p className="text-lg font-bold text-red-600">
                  {Math.max(...timeToHireByDepartment.map(d => d.avgDays))} days
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Metrics */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">{overview.totalApplications}</div>
            <p className="text-sm text-green-600 mb-4">
              +{overview.newApplications} in last {timeframe} days
            </p>
            <div className="text-xs text-muted-foreground">
              <div className="flex justify-between mb-1">
                <span>This week:</span>
                <span className="font-medium">67</span>
              </div>
              <div className="flex justify-between">
                <span>Last week:</span>
                <span className="font-medium">54</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Interviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">{overview.interviewsScheduled}</div>
            <p className="text-sm text-blue-600 mb-4">
              {overview.upcomingInterviews} upcoming
            </p>
            <div className="text-xs text-muted-foreground">
              <div className="flex justify-between mb-1">
                <span>Completed:</span>
                <span className="font-medium">
                  {overview.interviewsScheduled - overview.upcomingInterviews}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Completion rate:</span>
                <span className="font-medium">94%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">{overview.offersExtended}</div>
            <p className="text-sm text-green-600 mb-4">
              {overview.offersAccepted} accepted ({overview.offerAcceptanceRate}%)
            </p>
            <div className="text-xs text-muted-foreground">
              <div className="flex justify-between mb-1">
                <span>Pending:</span>
                <span className="font-medium">
                  {overview.offersExtended - overview.offersAccepted}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Declined:</span>
                <span className="font-medium">3</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
