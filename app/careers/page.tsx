'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

// Mock data - in production, fetch from /api/public/jobs
const mockJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    slug: 'senior-react-developer',
    description: 'We are looking for an experienced React developer to join our frontend team...',
    employmentType: 'FULL_TIME',
    experienceLevel: 'SENIOR',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    salaryVisible: true,
    salaryMin: 120000,
    salaryMax: 180000,
    salaryCurrency: 'USD',
    department: { name: 'Engineering' },
    location: { name: 'San Francisco, CA', remote: false },
    organization: { name: 'TechCorp' },
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    title: 'Product Manager',
    slug: 'product-manager',
    description: 'Join our product team and help shape the future of our platform...',
    employmentType: 'FULL_TIME',
    experienceLevel: 'MID',
    skills: ['Product Strategy', 'Agile', 'Analytics'],
    salaryVisible: false,
    department: { name: 'Product' },
    location: { name: 'Remote', remote: true },
    organization: { name: 'TechCorp' },
    publishedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
  },
  {
    id: '3',
    title: 'UX Designer',
    slug: 'ux-designer',
    description: 'Create beautiful and intuitive user experiences for millions of users...',
    employmentType: 'FULL_TIME',
    experienceLevel: 'MID',
    skills: ['Figma', 'UI Design', 'User Research'],
    salaryVisible: true,
    salaryMin: 90000,
    salaryMax: 130000,
    salaryCurrency: 'USD',
    department: { name: 'Design' },
    location: { name: 'New York, NY', remote: false },
    organization: { name: 'TechCorp' },
    publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
]

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null)
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)

  const departments = [...new Set(mockJobs.map(j => j.department.name))]
  const locations = [...new Set(mockJobs.map(j => j.location.name))]

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = !searchQuery ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDepartment = !selectedDepartment || job.department.name === selectedDepartment
    const matchesLocation = !selectedLocation || job.location.name === selectedLocation

    return matchesSearch && matchesDepartment && matchesLocation
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Join Our Team</h1>
            <p className="text-xl text-primary-100 mb-8">
              Help us build the future of recruiting technology
            </p>
            <div className="max-w-2xl mx-auto">
              <Input
                placeholder="Search positions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white text-gray-900 h-12 text-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Department
              </label>
              <div className="flex gap-2">
                <Button
                  variant={selectedDepartment === null ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedDepartment(null)}
                >
                  All
                </Button>
                {departments.map(dept => (
                  <Button
                    key={dept}
                    variant={selectedDepartment === dept ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedDepartment(dept)}
                  >
                    {dept}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Location
              </label>
              <div className="flex gap-2">
                <Button
                  variant={selectedLocation === null ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedLocation(null)}
                >
                  All
                </Button>
                {locations.map(loc => (
                  <Button
                    key={loc}
                    variant={selectedLocation === loc ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedLocation(loc)}
                  >
                    {loc}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {filteredJobs.length} Open Position{filteredJobs.length !== 1 ? 's' : ''}
          </h2>
        </div>

        <div className="grid gap-6">
          {filteredJobs.map((job) => (
            <Card
              key={job.id}
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => window.location.href = `/careers/${job.slug}`}
            >
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-bold text-gray-900">
                        {job.title}
                      </h3>
                      {job.location.remote && (
                        <Badge variant="info">Remote</Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {job.department.name}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {job.location.name}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {job.employmentType.replace('_', ' ')}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                        {job.experienceLevel}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {job.description}
                    </p>

                    {job.skills && job.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.skills.map((skill, i) => (
                          <Badge key={i} variant="secondary">{skill}</Badge>
                        ))}
                      </div>
                    )}

                    {job.salaryVisible && job.salaryMin && job.salaryMax && (
                      <p className="text-sm font-semibold text-gray-700">
                        ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()} {job.salaryCurrency}
                      </p>
                    )}
                  </div>

                  <Button size="lg" className="ml-4">
                    Apply Now
                  </Button>
                </div>

                <div className="text-xs text-gray-500">
                  Posted {Math.floor((Date.now() - new Date(job.publishedAt).getTime()) / (1000 * 60 * 60 * 24))} days ago
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No positions found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">TalentFlow</h2>
            <p className="text-gray-400 mb-6">
              Building the future of recruiting technology
            </p>
            <div className="flex justify-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white">About</a>
              <a href="#" className="text-gray-400 hover:text-white">Contact</a>
              <a href="#" className="text-gray-400 hover:text-white">Privacy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
