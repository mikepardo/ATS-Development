'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { getMatchGradeColor } from '@/lib/utils'

// Mock candidate data - in production, fetch from API
const mockCandidate = {
  id: '1',
  firstName: 'Sarah',
  lastName: 'Johnson',
  email: 'sarah.johnson@email.com',
  phone: '+1 (555) 123-4567',
  linkedIn: 'https://linkedin.com/in/sarahjohnson',
  github: 'https://github.com/sarahjohnson',
  portfolio: 'https://sarahjohnson.dev',
  currentTitle: 'Senior React Developer',
  currentCompany: 'Tech Startup Inc',
  location: 'San Francisco, CA',
  yearsExperience: 7,
  source: 'APPLIED',
  aiSummary: 'Highly experienced React developer with strong full-stack capabilities. Demonstrated leadership in previous roles with a track record of delivering complex features on time.',
  aiStrengths: [
    'Advanced React and TypeScript expertise',
    'Strong system design skills',
    'Proven leadership experience',
    'Excellent communication skills',
  ],
  aiConcerns: [
    'May be overqualified for junior positions',
    'Expects competitive compensation',
  ],
  aiSkillsExtracted: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS', 'Docker'],
  resumes: [
    {
      id: 'r1',
      fileName: 'sarah_johnson_resume.pdf',
      fileUrl: '/uploads/resumes/sarah_johnson_resume.pdf',
      isPrimary: true,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
      workHistory: [
        {
          company: 'Tech Startup Inc',
          title: 'Senior React Developer',
          startDate: '2020-01',
          endDate: 'Present',
          description: 'Leading frontend development for SaaS platform',
        },
        {
          company: 'Digital Agency',
          title: 'React Developer',
          startDate: '2018-06',
          endDate: '2020-01',
          description: 'Built multiple client websites and web applications',
        },
      ],
      education: [
        {
          institution: 'State University',
          degree: 'BS Computer Science',
          graduationYear: 2018,
        },
      ],
    },
  ],
  applications: [
    {
      id: 'a1',
      job: {
        id: 'j1',
        title: 'Senior React Developer',
        status: 'OPEN',
        department: { name: 'Engineering' },
      },
      status: 'IN_REVIEW',
      matchScore: 92,
      matchGrade: 'A',
      matchExplanation: 'Excellent match with strong React experience, TypeScript proficiency, and relevant leadership background.',
      strengthsAnalysis: [
        '7+ years of React development experience',
        'Strong TypeScript skills matching job requirements',
        'Leadership experience aligns with senior role expectations',
      ],
      concernsAnalysis: [
        'Verify availability for full-time position',
        'Discuss salary expectations early in process',
      ],
      investigationAreas: [
        'Ask about team leadership experience and examples',
        'Explore specific GraphQL projects and scale',
      ],
      appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      interviews: [],
      evaluations: [],
    },
  ],
  activities: [
    {
      type: 'APPLICATION_CREATED',
      description: 'Applied to Senior React Developer',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      user: { name: 'System' },
    },
    {
      type: 'AI_ANALYSIS_COMPLETED',
      description: 'AI analysis completed with 92% match score',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      user: { name: 'System' },
    },
  ],
  tags: [],
  createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
}

export default function CandidateDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'activity'>('overview')
  const [uploading, setUploading] = useState(false)

  const candidate = mockCandidate
  const primaryResume = candidate.resumes.find(r => r.isPrimary) || candidate.resumes[0]
  const latestApplication = candidate.applications[0]

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      if (latestApplication?.job.id) {
        formData.append('jobId', latestApplication.job.id)
      }

      const response = await fetch(`/api/candidates/${params.id}/resumes`, {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        // Reload page or update state
        window.location.reload()
      }
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="w-20 h-20 rounded-full bg-primary-500 text-white flex items-center justify-center font-semibold text-3xl">
            {candidate.firstName[0]}{candidate.lastName[0]}
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {candidate.firstName} {candidate.lastName}
            </h2>
            <p className="text-lg text-muted-foreground">
              {candidate.currentTitle} at {candidate.currentCompany}
            </p>
            <div className="flex gap-2 mt-2">
              <Badge variant="secondary">{candidate.source.replace('_', ' ')}</Badge>
              {latestApplication && (
                <Badge className={getMatchGradeColor(latestApplication.matchGrade as any)}>
                  Match: {latestApplication.matchScore}% ({latestApplication.matchGrade})
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Send Email</Button>
          <Button variant="outline">Schedule Interview</Button>
          <Button>Move to Next Stage</Button>
        </div>
      </div>

      {/* Contact Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-sm text-muted-foreground">Email</Label>
              <p className="font-medium">{candidate.email}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Phone</Label>
              <p className="font-medium">{candidate.phone}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Location</Label>
              <p className="font-medium">{candidate.location}</p>
            </div>
            {candidate.linkedIn && (
              <div>
                <Label className="text-sm text-muted-foreground">LinkedIn</Label>
                <a href={candidate.linkedIn} target="_blank" className="font-medium text-primary-500 hover:underline">
                  View Profile
                </a>
              </div>
            )}
            {candidate.github && (
              <div>
                <Label className="text-sm text-muted-foreground">GitHub</Label>
                <a href={candidate.github} target="_blank" className="font-medium text-primary-500 hover:underline">
                  View Profile
                </a>
              </div>
            )}
            {candidate.portfolio && (
              <div>
                <Label className="text-sm text-muted-foreground">Portfolio</Label>
                <a href={candidate.portfolio} target="_blank" className="font-medium text-primary-500 hover:underline">
                  View Site
                </a>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="border-b">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-primary-500 text-primary-500'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'applications'
                ? 'border-primary-500 text-primary-500'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Applications ({candidate.applications.length})
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'activity'
                ? 'border-primary-500 text-primary-500'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Activity
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* AI Analysis */}
            {candidate.aiSummary && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    AI Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Summary</h4>
                    <p className="text-sm text-muted-foreground">{candidate.aiSummary}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-green-600">Strengths</h4>
                    <ul className="space-y-1">
                      {candidate.aiStrengths.map((strength, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {candidate.aiConcerns.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2 text-amber-600">Areas to Explore</h4>
                      <ul className="space-y-1">
                        {candidate.aiConcerns.map((concern, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <svg className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            {concern}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {latestApplication?.investigationAreas && latestApplication.investigationAreas.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Suggested Interview Questions</h4>
                      <ul className="space-y-1">
                        {latestApplication.investigationAreas.map((area, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <svg className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {area}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Resume */}
            {primaryResume && (
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Resume</CardTitle>
                    <div className="flex gap-2">
                      <Label htmlFor="resume-upload" className="cursor-pointer">
                        <Button variant="outline" size="sm" asChild>
                          <span>{uploading ? 'Uploading...' : 'Upload New'}</span>
                        </Button>
                      </Label>
                      <Input
                        id="resume-upload"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={handleResumeUpload}
                        disabled={uploading}
                      />
                      <Button variant="outline" size="sm">Download</Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {primaryResume.fileName}
                  </div>

                  {/* Work History */}
                  {primaryResume.workHistory && primaryResume.workHistory.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3">Work History</h4>
                      <div className="space-y-4">
                        {primaryResume.workHistory.map((work: any, i: number) => (
                          <div key={i} className="border-l-2 border-primary-500 pl-4">
                            <h5 className="font-medium">{work.title}</h5>
                            <p className="text-sm text-muted-foreground">{work.company}</p>
                            <p className="text-xs text-muted-foreground">
                              {work.startDate} - {work.endDate}
                            </p>
                            {work.description && (
                              <p className="text-sm mt-1">{work.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {primaryResume.education && primaryResume.education.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3">Education</h4>
                      <div className="space-y-2">
                        {primaryResume.education.map((edu: any, i: number) => (
                          <div key={i}>
                            <h5 className="font-medium">{edu.degree}</h5>
                            <p className="text-sm text-muted-foreground">
                              {edu.institution} • {edu.graduationYear}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skills */}
            {candidate.aiSkillsExtracted && candidate.aiSkillsExtracted.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {candidate.aiSkillsExtracted.map((skill, i) => (
                      <Badge key={i} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Experience */}
            <Card>
              <CardHeader>
                <CardTitle>Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{candidate.yearsExperience}</div>
                <p className="text-sm text-muted-foreground">years of experience</p>
              </CardContent>
            </Card>

            {/* Export Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Export</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full">
                  Export to PDF
                </Button>
                <Button variant="outline" className="w-full">
                  Export to Word
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'applications' && (
        <div className="space-y-4">
          {candidate.applications.map((application) => (
            <Card key={application.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{application.job.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {application.job.department.name} • Applied{' '}
                      {new Date(application.appliedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getMatchGradeColor(application.matchGrade as any)}>
                      {application.matchScore}% ({application.matchGrade})
                    </Badge>
                    <Badge variant="info">{application.status.replace('_', ' ')}</Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Match Analysis</h4>
                    <p className="text-sm text-muted-foreground">{application.matchExplanation}</p>
                  </div>

                  {application.strengthsAnalysis && application.strengthsAnalysis.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2 text-green-600">Key Strengths</h4>
                      <ul className="space-y-1">
                        {application.strengthsAnalysis.map((strength, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <svg className="w-4 h-4 text-green-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {application.concernsAnalysis && application.concernsAnalysis.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2 text-amber-600">Points to Address</h4>
                      <ul className="space-y-1">
                        {application.concernsAnalysis.map((concern, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <svg className="w-4 h-4 text-amber-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            {concern}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'activity' && (
        <Card>
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {candidate.activities.map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-500 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(activity.createdAt).toLocaleString()} • {activity.user.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
