import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

// GET /api/public/jobs/[slug] - Get public job details
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const job = await prisma.job.findFirst({
      where: {
        slug: params.slug,
        status: 'OPEN',
        publishedAt: { not: null },
      },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        requirements: true,
        responsibilities: true,
        benefits: true,
        salaryMin: true,
        salaryMax: true,
        salaryCurrency: true,
        salaryVisible: true,
        employmentType: true,
        experienceLevel: true,
        skills: true,
        publishedAt: true,
        department: {
          select: {
            name: true,
          },
        },
        location: {
          select: {
            name: true,
            city: true,
            state: true,
            country: true,
            remote: true,
          },
        },
        organization: {
          select: {
            name: true,
            logo: true,
            website: true,
          },
        },
        screeningQuestions: {
          orderBy: { order: 'asc' },
        },
      },
    })

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 })
    }

    return NextResponse.json(job)
  } catch (error) {
    console.error('Error fetching job:', error)
    return NextResponse.json(
      { error: 'Failed to fetch job' },
      { status: 500 }
    )
  }
}
