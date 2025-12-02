'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { getMatchGradeColor } from '@/lib/utils'

// Mock data - in production, this would come from API
const mockCandidates = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    currentTitle: 'Senior React Developer',
    currentCompany: 'Tech Startup Inc',
    location: 'San Francisco, CA',
    yearsExperience: 7,
    source: 'APPLIED',
    aiSkillsExtracted: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    resumes: [{ isPrimary: true, fileName: 'sarah_johnson_resume.pdf' }],
    applications: [
      {
        job: { title: 'Senior React Developer', status: 'OPEN' },
        matchScore: 92,
        matchGrade: 'A',
        status: 'IN_REVIEW',
        appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
    _count: { applications: 1, resumes: 1 },
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 234-5678',
    currentTitle: 'Product Manager',
    currentCompany: 'Enterprise Solutions Ltd',
    location: 'Remote',
    yearsExperience: 5,
    source: 'LINKEDIN',
    aiSkillsExtracted: ['Product Strategy', 'Agile', 'Analytics', 'Leadership'],
    resumes: [{ isPrimary: true, fileName: 'michael_chen_resume.pdf' }],
    applications: [
      {
        job: { title: 'Product Manager', status: 'OPEN' },
        matchScore: 78,
        matchGrade: 'B',
        status: 'SCREENING',
        appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
    ],
    _count: { applications: 1, resumes: 1 },
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: '3',
    firstName: 'Emma',
    lastName: 'Davis',
    email: 'emma.davis@email.com',
    phone: '+1 (555) 345-6789',
    currentTitle: 'UX Designer',
    currentCompany: 'Design Studio',
    location: 'New York, NY',
    yearsExperience: 4,
    source: 'REFERRED',
    aiSkillsExtracted: ['Figma', 'UI Design', 'User Research', 'Prototyping'],
    resumes: [{ isPrimary: true, fileName: 'emma_davis_resume.pdf' }],
    applications: [
      {
        job: { title: 'UX Designer', status: 'OPEN' },
        matchScore: 85,
        matchGrade: 'A',
        status: 'INTERVIEWING',
        appliedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
      },
    ],
    _count: { applications: 1, resumes: 1 },
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
  },
]

export default function CandidatesPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Candidates</h2>
          <p className="text-muted-foreground">
            Manage and track all your candidates
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => (window.location.href = '/dashboard/candidates/import')}
          >
            Import
          </Button>
          <Button
            onClick={() => (window.location.href = '/dashboard/candidates/new')}
          >
            Add Candidate
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Candidates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCandidates.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Pipelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockCandidates.filter((c) => c.applications.length > 0).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              High Match (A Grade)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {
                mockCandidates.filter(
                  (c) => c.applications[0]?.matchGrade === 'A'
                ).length
              }
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Interviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {
                mockCandidates.filter(
                  (c) => c.applications[0]?.status === 'INTERVIEWING'
                ).length
              }
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <Input
          placeholder="Search candidates by name, email, title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-md"
        />
        <Button variant="outline">Source</Button>
        <Button variant="outline">Status</Button>
        <Button variant="outline">Match Grade</Button>
      </div>

      {/* Candidates List */}
      <div className="grid gap-4">
        {mockCandidates.map((candidate) => {
          const latestApplication = candidate.applications[0]
          return (
            <Card
              key={candidate.id}
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() =>
                (window.location.href = `/dashboard/candidates/${candidate.id}`)
              }
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center font-semibold text-lg">
                      {candidate.firstName[0]}
                      {candidate.lastName[0]}
                    </div>

                    {/* Candidate Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">
                          {candidate.firstName} {candidate.lastName}
                        </h3>
                        {latestApplication && (
                          <Badge
                            className={getMatchGradeColor(
                              latestApplication.matchGrade as any
                            )}
                          >
                            Match: {latestApplication.matchScore}% (
                            {latestApplication.matchGrade})
                          </Badge>
                        )}
                        <Badge variant="secondary">
                          {candidate.source.replace('_', ' ')}
                        </Badge>
                      </div>

                      <div className="space-y-1 text-sm text-muted-foreground mb-3">
                        <p className="font-medium text-foreground">
                          {candidate.currentTitle} at {candidate.currentCompany}
                        </p>
                        <div className="flex gap-4">
                          <span className="flex items-center gap-1">
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                              />
                            </svg>
                            {candidate.email}
                          </span>
                          {candidate.phone && (
                            <span className="flex items-center gap-1">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                />
                              </svg>
                              {candidate.phone}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <svg
                              className="w-4 h-4"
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
                            {candidate.location}
                          </span>
                          <span>{candidate.yearsExperience} years exp</span>
                        </div>
                      </div>

                      {/* Skills */}
                      {candidate.aiSkillsExtracted &&
                        candidate.aiSkillsExtracted.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {candidate.aiSkillsExtracted.map((skill, i) => (
                              <Badge key={i} variant="secondary">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        )}

                      {/* Application Status */}
                      {latestApplication && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">
                            Applied to:
                          </span>
                          <span className="font-medium">
                            {latestApplication.job.title}
                          </span>
                          <Badge
                            variant={
                              latestApplication.status === 'INTERVIEWING'
                                ? 'info'
                                : latestApplication.status === 'IN_REVIEW'
                                ? 'warning'
                                : 'secondary'
                            }
                          >
                            {latestApplication.status.replace('_', ' ')}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Profile
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
