'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

// Mock data - in production, this would come from the API
const mockInterviews = [
  {
    id: '1',
    title: 'Technical Interview',
    type: 'TECHNICAL',
    status: 'SCHEDULED',
    scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    duration: 60,
    location: 'Video Call',
    meetingUrl: 'https://meet.google.com/abc-defg-hij',
    application: {
      candidate: {
        firstName: 'Sarah',
        lastName: 'Johnson',
        currentTitle: 'Senior React Developer',
      },
      job: {
        title: 'Senior React Developer',
        department: { name: 'Engineering' },
      },
    },
    interviewer: {
      name: 'John Smith',
      email: 'john@company.com',
    },
    interviewGuide: {
      questions: [
        {
          question: 'Can you describe your experience with React hooks and when you would use each type?',
          purpose: 'Assess deep understanding of React fundamentals',
          followUps: ['How do you handle complex state management?', 'What about custom hooks?'],
          lookingFor: 'Clear explanation of useState, useEffect, useMemo, useCallback with practical examples',
        },
        {
          question: 'Tell me about a challenging technical problem you solved recently.',
          purpose: 'Evaluate problem-solving approach and technical depth',
          followUps: ['What alternatives did you consider?', 'How did you measure success?'],
          lookingFor: 'Structured problem-solving approach, consideration of trade-offs',
        },
      ],
      scorecardCriteria: [
        {
          criterion: 'Technical Skills',
          description: 'React, TypeScript, and modern web development',
          scale: '1=Weak, 3=Meets expectations, 5=Exceeds expectations',
        },
        {
          criterion: 'Problem Solving',
          description: 'Ability to analyze and solve complex problems',
          scale: '1=Weak, 3=Meets expectations, 5=Exceeds expectations',
        },
      ],
      candidateSpecificNotes: 'Strong background in React. Focus on leadership experience and system design capabilities.',
    },
  },
  {
    id: '2',
    title: 'Culture Fit Interview',
    type: 'CULTURE_FIT',
    status: 'SCHEDULED',
    scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    duration: 45,
    location: 'Office - Conference Room A',
    application: {
      candidate: {
        firstName: 'Michael',
        lastName: 'Chen',
        currentTitle: 'Product Manager',
      },
      job: {
        title: 'Product Manager',
        department: { name: 'Product' },
      },
    },
    interviewer: {
      name: 'Emily Davis',
      email: 'emily@company.com',
    },
    interviewGuide: null,
  },
  {
    id: '3',
    title: 'Phone Screen',
    type: 'PHONE_SCREEN',
    status: 'COMPLETED',
    scheduledAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    duration: 30,
    completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    application: {
      candidate: {
        firstName: 'Emma',
        lastName: 'Davis',
        currentTitle: 'UX Designer',
      },
      job: {
        title: 'UX Designer',
        department: { name: 'Design' },
      },
    },
    interviewer: {
      name: 'Alex Johnson',
      email: 'alex@company.com',
    },
    interviewGuide: null,
  },
]

export default function InterviewsPage() {
  const [filter, setFilter] = useState<'upcoming' | 'past' | 'all'>('upcoming')
  const [selectedInterview, setSelectedInterview] = useState<any>(null)

  const filteredInterviews = mockInterviews.filter((interview) => {
    if (filter === 'upcoming') {
      return interview.scheduledAt && interview.scheduledAt > new Date()
    } else if (filter === 'past') {
      return interview.status === 'COMPLETED' || (interview.scheduledAt && interview.scheduledAt < new Date())
    }
    return true
  })

  const handleGenerateGuide = async (interviewId: string) => {
    try {
      const response = await fetch(`/api/interviews/${interviewId}/guide/generate`, {
        method: 'POST',
      })
      if (response.ok) {
        const data = await response.json()
        // Update state or reload
        window.location.reload()
      }
    } catch (error) {
      console.error('Failed to generate guide:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Interviews</h2>
          <p className="text-muted-foreground">
            Manage and conduct candidate interviews
          </p>
        </div>
        <Button onClick={() => (window.location.href = '/dashboard/interviews/schedule')}>
          Schedule Interview
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">94%</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex gap-2">
          <Button
            variant={filter === 'upcoming' ? 'default' : 'outline'}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming
          </Button>
          <Button
            variant={filter === 'past' ? 'default' : 'outline'}
            onClick={() => setFilter('past')}
          >
            Past
          </Button>
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All
          </Button>
        </div>
        <Input placeholder="Search interviews..." className="max-w-sm" />
      </div>

      {/* Interview List */}
      <div className="grid gap-4">
        {filteredInterviews.map((interview) => (
          <Card
            key={interview.id}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedInterview(interview)}
          >
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{interview.title}</h3>
                    <Badge
                      variant={
                        interview.status === 'SCHEDULED'
                          ? 'default'
                          : interview.status === 'COMPLETED'
                          ? 'success'
                          : 'secondary'
                      }
                    >
                      {interview.status}
                    </Badge>
                    <Badge variant="outline">{interview.type.replace('_', ' ')}</Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Candidate:</span>
                      <p className="font-medium">
                        {interview.application.candidate.firstName}{' '}
                        {interview.application.candidate.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {interview.application.candidate.currentTitle}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Position:</span>
                      <p className="font-medium">{interview.application.job.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {interview.application.job.department.name}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Date & Time:</span>
                      <p className="font-medium">
                        {interview.scheduledAt
                          ? new Date(interview.scheduledAt).toLocaleDateString()
                          : 'Not scheduled'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {interview.scheduledAt
                          ? new Date(interview.scheduledAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })
                          : ''}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Interviewer:</span>
                      <p className="font-medium">{interview.interviewer.name}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  {interview.meetingUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={interview.meetingUrl} target="_blank">
                        Join
                      </a>
                    </Button>
                  )}
                  {!interview.interviewGuide && interview.status !== 'COMPLETED' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleGenerateGuide(interview.id)
                      }}
                    >
                      Generate Guide
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>

              {interview.interviewGuide && (
                <div className="mt-4 p-4 bg-primary-50 rounded-lg">
                  <div className="flex items-center gap-2 text-sm font-medium text-primary-700">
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
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Interview guide ready ({interview.interviewGuide.questions.length}{' '}
                    questions)
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Interview Guide Modal/Detail View would go here */}
      {selectedInterview && selectedInterview.interviewGuide && (
        <Card className="mt-6">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>Interview Guide</CardTitle>
                <CardDescription>
                  {selectedInterview.application.candidate.firstName}{' '}
                  {selectedInterview.application.candidate.lastName} •{' '}
                  {selectedInterview.application.job.title}
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => setSelectedInterview(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {selectedInterview.interviewGuide.candidateSpecificNotes && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold mb-2 text-blue-900">
                  Candidate-Specific Notes
                </h4>
                <p className="text-sm text-blue-800">
                  {selectedInterview.interviewGuide.candidateSpecificNotes}
                </p>
              </div>
            )}

            <div>
              <h4 className="font-semibold text-lg mb-4">Interview Questions</h4>
              <div className="space-y-6">
                {selectedInterview.interviewGuide.questions.map((q: any, i: number) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-start gap-2">
                            <Badge variant="secondary">{i + 1}</Badge>
                            <h5 className="font-semibold flex-1">{q.question}</h5>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">
                            <strong>Purpose:</strong> {q.purpose}
                          </p>
                        </div>

                        {q.followUps && q.followUps.length > 0 && (
                          <div>
                            <p className="text-sm font-medium mb-1">Follow-up questions:</p>
                            <ul className="list-disc list-inside space-y-1">
                              {q.followUps.map((followUp: string, j: number) => (
                                <li key={j} className="text-sm text-muted-foreground">
                                  {followUp}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="p-3 bg-green-50 rounded">
                          <p className="text-sm">
                            <strong className="text-green-900">Looking for:</strong>{' '}
                            <span className="text-green-800">{q.lookingFor}</span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Evaluation Scorecard</h4>
              <div className="space-y-3">
                {selectedInterview.interviewGuide.scorecardCriteria.map((c: any, i: number) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <h5 className="font-semibold">{c.criterion}</h5>
                      <p className="text-sm text-muted-foreground mt-1">{c.description}</p>
                      <p className="text-xs text-muted-foreground mt-2">{c.scale}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
