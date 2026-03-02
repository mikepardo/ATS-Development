'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'

export default function NewJobPage() {
  const [mode, setMode] = useState<'ai' | 'template' | 'scratch'>('ai')
  const [aiPrompt, setAiPrompt] = useState('')
  const [generating, setGenerating] = useState(false)
  const [jobData, setJobData] = useState<any>(null)
  const [biasIssues, setBiasIssues] = useState<any[]>([])

  const handleGenerateWithAI = async () => {
    if (!aiPrompt.trim()) return

    setGenerating(true)
    try {
      const response = await fetch('/api/templates/job-descriptions/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      })

      const data = await response.json()
      setJobData(data)

      if (data.biasAnalysis?.issues) {
        setBiasIssues(data.biasAnalysis.issues)
      }
    } catch (error) {
      console.error('Error generating job description:', error)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Create New Job</h2>
        <p className="text-muted-foreground">
          Use AI to generate, choose a template, or start from scratch
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          variant={mode === 'ai' ? 'default' : 'outline'}
          onClick={() => setMode('ai')}
        >
          Generate with AI
        </Button>
        <Button
          variant={mode === 'template' ? 'default' : 'outline'}
          onClick={() => setMode('template')}
        >
          Use Template
        </Button>
        <Button
          variant={mode === 'scratch' ? 'default' : 'outline'}
          onClick={() => setMode('scratch')}
        >
          Start from Scratch
        </Button>
      </div>

      {mode === 'ai' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>AI Job Description Generator</CardTitle>
              <CardDescription>
                Describe the role you're hiring for and let AI create a complete job description
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="prompt">What role are you hiring for?</Label>
                <Textarea
                  id="prompt"
                  placeholder="e.g., Senior React Developer with 5+ years experience, working on our e-commerce platform..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  rows={6}
                />
                <p className="text-xs text-muted-foreground">
                  Be specific about the role, experience level, key skills, and what makes your company unique
                </p>
              </div>

              <Button
                onClick={handleGenerateWithAI}
                disabled={!aiPrompt.trim() || generating}
                className="w-full"
              >
                {generating ? 'Generating...' : 'Generate Job Description'}
              </Button>

              {jobData && (
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Generated Content</h3>
                    <Badge variant="success">Ready</Badge>
                  </div>

                  {biasIssues.length > 0 && (
                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                      <h4 className="font-medium text-amber-900 mb-2">
                        Bias Detection Alert
                      </h4>
                      <ul className="space-y-2">
                        {biasIssues.map((issue, i) => (
                          <li key={i} className="text-sm text-amber-800">
                            <span className="font-medium">&quot;{issue.text}&quot;</span>
                            <p className="text-xs mt-1">{issue.explanation}</p>
                            <p className="text-xs mt-1">
                              Consider: {issue.alternatives?.join(' or ')}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Button className="w-full" onClick={() => {
                    // Here you would populate the form with the generated data
                    setMode('scratch')
                  }}>
                    Use This Description
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>
                {jobData ? 'Your generated job description' : 'Generated content will appear here'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {jobData ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-xl mb-2">{jobData.title}</h3>
                    {jobData.skills && jobData.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {jobData.skills.map((skill: string, i: number) => (
                          <Badge key={i} variant="secondary">{skill}</Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {jobData.description && (
                    <div>
                      <h4 className="font-semibold mb-2">About the Role</h4>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {jobData.description}
                      </p>
                    </div>
                  )}

                  {jobData.responsibilities && (
                    <div>
                      <h4 className="font-semibold mb-2">Responsibilities</h4>
                      <div className="text-sm text-muted-foreground whitespace-pre-line">
                        {jobData.responsibilities}
                      </div>
                    </div>
                  )}

                  {jobData.requirements && (
                    <div>
                      <h4 className="font-semibold mb-2">Requirements</h4>
                      <div className="text-sm text-muted-foreground whitespace-pre-line">
                        {jobData.requirements}
                      </div>
                    </div>
                  )}

                  {jobData.benefits && (
                    <div>
                      <h4 className="font-semibold mb-2">Benefits</h4>
                      <div className="text-sm text-muted-foreground whitespace-pre-line">
                        {jobData.benefits}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-64 text-muted-foreground">
                  <p>No content generated yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {mode === 'template' && (
        <Card>
          <CardHeader>
            <CardTitle>Choose a Template</CardTitle>
            <CardDescription>
              Select from our library of pre-built job description templates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card className="hover:border-primary-500 cursor-pointer transition">
                <CardHeader>
                  <CardTitle className="text-base">Senior Software Engineer</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary">Engineering</Badge>
                </CardContent>
              </Card>
              <Card className="hover:border-primary-500 cursor-pointer transition">
                <CardHeader>
                  <CardTitle className="text-base">Product Manager</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary">Product</Badge>
                </CardContent>
              </Card>
              <Card className="hover:border-primary-500 cursor-pointer transition">
                <CardHeader>
                  <CardTitle className="text-base">UX Designer</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary">Design</Badge>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      )}

      {mode === 'scratch' && (
        <Card>
          <CardHeader>
            <CardTitle>Job Details</CardTitle>
            <CardDescription>
              Create your job description from scratch
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Senior React Developer"
                  defaultValue={jobData?.title}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="e.g., San Francisco, CA or Remote" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Job Description</Label>
              <Textarea
                id="description"
                placeholder="Provide an overview of the role and your company..."
                rows={4}
                defaultValue={jobData?.description}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="responsibilities">Responsibilities</Label>
              <Textarea
                id="responsibilities"
                placeholder="List the key responsibilities..."
                rows={6}
                defaultValue={jobData?.responsibilities}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requirements">Requirements</Label>
              <Textarea
                id="requirements"
                placeholder="List the required qualifications..."
                rows={6}
                defaultValue={jobData?.requirements}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="benefits">Benefits</Label>
              <Textarea
                id="benefits"
                placeholder="List the benefits and perks..."
                rows={4}
                defaultValue={jobData?.benefits}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="salaryMin">Minimum Salary</Label>
                <Input id="salaryMin" type="number" placeholder="e.g., 120000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salaryMax">Maximum Salary</Label>
                <Input id="salaryMax" type="number" placeholder="e.g., 180000" />
              </div>
            </div>

            <div className="flex gap-2">
              <Button>Save as Draft</Button>
              <Button variant="outline">Save as Template</Button>
              <Button variant="default">Publish Job</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
