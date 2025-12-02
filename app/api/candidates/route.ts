import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/db/prisma'
import { z } from 'zod'

const candidateSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().optional(),
  linkedIn: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
  portfolio: z.string().url().optional().or(z.literal('')),
  location: z.string().optional(),
  currentTitle: z.string().optional(),
  currentCompany: z.string().optional(),
  yearsExperience: z.number().optional(),
  source: z.enum(['APPLIED', 'SOURCED', 'REFERRED', 'AGENCY', 'INTERNAL', 'JOB_BOARD', 'LINKEDIN', 'CAREER_SITE', 'OTHER']).optional(),
  sourceDetail: z.string().optional(),
})

// GET /api/candidates - List all candidates
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search')
    const source = searchParams.get('source')

    const where: any = {
      organizationId: session.user.organizationId,
    }

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { currentTitle: { contains: search, mode: 'insensitive' } },
        { currentCompany: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (source) {
      where.source = source
    }

    const [candidates, total] = await Promise.all([
      prisma.candidate.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          resumes: {
            where: { isPrimary: true },
            take: 1,
          },
          applications: {
            include: {
              job: {
                select: { title: true, status: true },
              },
            },
            orderBy: { appliedAt: 'desc' },
            take: 1,
          },
          _count: {
            select: {
              applications: true,
              resumes: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.candidate.count({ where }),
    ])

    return NextResponse.json({
      candidates,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching candidates:', error)
    return NextResponse.json(
      { error: 'Failed to fetch candidates' },
      { status: 500 }
    )
  }
}

// POST /api/candidates - Create a new candidate
export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = candidateSchema.parse(body)

    // Check if candidate already exists in this organization
    const existing = await prisma.candidate.findFirst({
      where: {
        email: validatedData.email,
        organizationId: session.user.organizationId,
      },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'Candidate with this email already exists' },
        { status: 409 }
      )
    }

    const candidate = await prisma.candidate.create({
      data: {
        ...validatedData,
        organizationId: session.user.organizationId,
      },
      include: {
        resumes: true,
        applications: true,
      },
    })

    return NextResponse.json(candidate, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    console.error('Error creating candidate:', error)
    return NextResponse.json(
      { error: 'Failed to create candidate' },
      { status: 500 }
    )
  }
}
