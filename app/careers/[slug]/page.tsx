'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

// Mock job data - in production, fetch from /api/public/jobs/[slug]
const mockJob = {
  id: '1',
  title: 'Senior React Developer',
  slug: 'senior-react-developer',
  description: `We are looking for an experienced React developer to join our frontend team and help build the next generation of our platform.

You'll work closely with product managers, designers, and other engineers to create beautiful, performant user experiences that delight our customers.`,
  responsibilities: `• Lead frontend development initiatives
• Architect and implement new features
• Mentor junior developers
• Code review and quality assurance
• Collaborate with design and product teams`,
  requirements: `• 5+ years of professional React development experience
• Strong TypeScript skills
• Experience with modern frontend tooling (Next.js, Webpack, etc.)
• Understanding of web performance optimization
• Excellent communication skills`,
  benefits: `• Competitive salary and equity
• Health, dental, and vision insurance
• 401(k) with company match
• Unlimited PTO
• Remote-friendly culture
• Professional development budget`,
  employmentType: 'FULL_TIME',
  experienceLevel: 'SENIOR',
  skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Next.js'],
  salaryVisible: true,
  salaryMin: 120000,
  salaryMax: 180000,
  salaryCurrency: 'USD',
  department: { name: 'Engineering' },
  location: { name: 'San Francisco, CA', remote: false },
  organization: {
    name: 'TechCorp',
    logo: null,
    website: 'https://techcorp.com',
  },
}

export default function JobDetailPage({ params }: { params: { slug: string } }) {
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    linkedIn: '',
    github: '',
    currentTitle: '',
    currentCompany: '',
    location: '',
    coverLetter: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const response = await fetch('/api/public/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: mockJob.id,
          ...formData,
        }),
      })

      if (response.ok) {
        setSubmitted(true)
      }
    } catch (error) {
      console.error('Application failed:', error)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for applying to {mockJob.title}. We'll review your application and get back to you soon.
            </p>
            <Button onClick={() => window.location.href = '/careers'}>
              Back to Careers
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <a href="/careers" className="text-primary-500 hover:underline text-sm">
            ← Back to Careers
          </a>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {mockJob.title}
              </h1>
              <div className="flex flex-wrap gap-3 mb-6">
                <Badge variant="default">{mockJob.department.name}</Badge>
                <Badge variant="outline">{mockJob.location.name}</Badge>
                <Badge variant="outline">{mockJob.employmentType.replace('_', ' ')}</Badge>
                <Badge variant="outline">{mockJob.experienceLevel}</Badge>
              </div>
            </div>

            <Card>
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3">About the Role</h3>
                  <p className="text-gray-700 whitespace-pre-line">
                    {mockJob.description}
                  </p>
                </div>

                {mockJob.responsibilities && (
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Responsibilities</h3>
                    <div className="text-gray-700 whitespace-pre-line">
                      {mockJob.responsibilities}
                    </div>
                  </div>
                )}

                {mockJob.requirements && (
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Requirements</h3>
                    <div className="text-gray-700 whitespace-pre-line">
                      {mockJob.requirements}
                    </div>
                  </div>
                )}

                {mockJob.benefits && (
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Benefits</h3>
                    <div className="text-gray-700 whitespace-pre-line">
                      {mockJob.benefits}
                    </div>
                  </div>
                )}

                {mockJob.skills && mockJob.skills.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Key Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {mockJob.skills.map((skill, i) => (
                        <Badge key={i} variant="secondary">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Application Form */}
            {showForm && (
              <Card>
                <CardHeader>
                  <CardTitle>Apply for this Position</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="linkedIn">LinkedIn</Label>
                      <Input
                        id="linkedIn"
                        type="url"
                        placeholder="https://linkedin.com/in/yourprofile"
                        value={formData.linkedIn}
                        onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="github">GitHub</Label>
                      <Input
                        id="github"
                        type="url"
                        placeholder="https://github.com/yourusername"
                        value={formData.github}
                        onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="currentTitle">Current Title</Label>
                      <Input
                        id="currentTitle"
                        value={formData.currentTitle}
                        onChange={(e) => setFormData({ ...formData, currentTitle: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="currentCompany">Current Company</Label>
                      <Input
                        id="currentCompany"
                        value={formData.currentCompany}
                        onChange={(e) => setFormData({ ...formData, currentCompany: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
                      <Textarea
                        id="coverLetter"
                        rows={6}
                        placeholder="Tell us why you're interested in this role..."
                        value={formData.coverLetter}
                        onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button type="submit" disabled={submitting}>
                        {submitting ? 'Submitting...' : 'Submit Application'}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <Button
                  size="lg"
                  className="w-full mb-4"
                  onClick={() => setShowForm(true)}
                >
                  Apply Now
                </Button>

                {mockJob.salaryVisible && mockJob.salaryMin && mockJob.salaryMax && (
                  <div className="mb-4 pb-4 border-b">
                    <h4 className="text-sm font-semibold text-gray-700 mb-1">Salary Range</h4>
                    <p className="text-lg font-bold">
                      ${mockJob.salaryMin.toLocaleString()} - ${mockJob.salaryMax.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">{mockJob.salaryCurrency} per year</p>
                  </div>
                )}

                <div className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Department</h4>
                    <p className="text-gray-600">{mockJob.department.name}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Location</h4>
                    <p className="text-gray-600">{mockJob.location.name}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Employment Type</h4>
                    <p className="text-gray-600">{mockJob.employmentType.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Experience Level</h4>
                    <p className="text-gray-600">{mockJob.experienceLevel}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-3">About {mockJob.organization.name}</h4>
                <p className="text-sm text-gray-600 mb-4">
                  We're building the future of recruiting technology.
                </p>
                <a
                  href={mockJob.organization.website}
                  target="_blank"
                  className="text-sm text-primary-500 hover:underline"
                >
                  Visit our website →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
