'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

export default function JobsPage() {
  const [view, setView] = useState<'list' | 'templates'>('list')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Jobs</h2>
          <p className="text-muted-foreground">
            Manage your open positions and job templates
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={view === 'list' ? 'default' : 'outline'}
            onClick={() => setView('list')}
          >
            All Jobs
          </Button>
          <Button
            variant={view === 'templates' ? 'default' : 'outline'}
            onClick={() => setView('templates')}
          >
            Templates
          </Button>
          <Button onClick={() => window.location.href = '/dashboard/jobs/new'}>
            Create Job
          </Button>
        </div>
      </div>

      {view === 'list' ? (
        <div className="space-y-4">
          <div className="flex gap-4">
            <Input placeholder="Search jobs..." className="max-w-sm" />
            <Button variant="outline">Filter</Button>
          </div>

          <div className="grid gap-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Senior React Developer</CardTitle>
                    <CardDescription>Engineering • San Francisco, CA</CardDescription>
                  </div>
                  <Badge variant="success">Open</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">45</span> applications •
                    <span className="ml-2 font-medium">12</span> in pipeline •
                    <span className="ml-2">Posted 5 days ago</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Product Manager</CardTitle>
                    <CardDescription>Product • Remote</CardDescription>
                  </div>
                  <Badge variant="success">Open</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">89</span> applications •
                    <span className="ml-2 font-medium">23</span> in pipeline •
                    <span className="ml-2">Posted 12 days ago</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>UX Designer</CardTitle>
                    <CardDescription>Design • New York, NY</CardDescription>
                  </div>
                  <Badge variant="warning">Draft</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    Draft • Not published yet
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button size="sm">Publish</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex gap-4">
            <Input placeholder="Search templates..." className="max-w-sm" />
            <Button variant="outline">Category</Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:border-primary-500 cursor-pointer transition">
              <CardHeader>
                <CardTitle className="text-lg">Senior Software Engineer</CardTitle>
                <CardDescription>Engineering</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">Node.js</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive template for senior engineering roles
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-primary-500 cursor-pointer transition">
              <CardHeader>
                <CardTitle className="text-lg">Product Manager</CardTitle>
                <CardDescription>Product</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary">Strategy</Badge>
                    <Badge variant="secondary">Analytics</Badge>
                    <Badge variant="secondary">Leadership</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Template for mid-to-senior product management roles
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-primary-500 cursor-pointer transition">
              <CardHeader>
                <CardTitle className="text-lg">UX/UI Designer</CardTitle>
                <CardDescription>Design</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary">Figma</Badge>
                    <Badge variant="secondary">UI Design</Badge>
                    <Badge variant="secondary">User Research</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Complete template for design roles
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-primary-500 cursor-pointer transition">
              <CardHeader>
                <CardTitle className="text-lg">DevOps Engineer</CardTitle>
                <CardDescription>Engineering</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary">AWS</Badge>
                    <Badge variant="secondary">Docker</Badge>
                    <Badge variant="secondary">Kubernetes</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Template for infrastructure and DevOps positions
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-primary-500 cursor-pointer transition">
              <CardHeader>
                <CardTitle className="text-lg">Data Scientist</CardTitle>
                <CardDescription>Data & Analytics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">ML</Badge>
                    <Badge variant="secondary">SQL</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Template for data science and ML roles
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-primary-500 cursor-pointer transition">
              <CardHeader>
                <CardTitle className="text-lg">Marketing Manager</CardTitle>
                <CardDescription>Marketing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary">Digital Marketing</Badge>
                    <Badge variant="secondary">SEO</Badge>
                    <Badge variant="secondary">Analytics</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Template for marketing and growth roles
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
