import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

// GET /api/public/jobs - Public job listings (no auth required)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search')
    const department = searchParams.get('department')
    const location = searchParams.get('location')
    const employmentType = searchParams.get('employmentType')
    const experienceLevel = searchParams.get('experienceLevel')

    const where: any = {
      status: 'OPEN',
      publishedAt: { not: null },
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (department) {
      where.departmentId = department
    }

    if (location) {
      where.locationId = location
    }

    if (employmentType) {
      where.employmentType = employmentType
    }

    if (experienceLevel) {
      where.experienceLevel = experienceLevel
    }

    const [jobs, total] = await Promise.all([
      prisma.job.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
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
              id: true,
              name: true,
            },
          },
          location: {
            select: {
              id: true,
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
        },
        orderBy: { publishedAt: 'desc' },
      }),
      prisma.job.count({ where }),
    ])

    return NextResponse.json({
      jobs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching public jobs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    )
  }
}
