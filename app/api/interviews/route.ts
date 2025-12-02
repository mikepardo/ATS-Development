import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/db/prisma'
import { z } from 'zod'

const interviewSchema = z.object({
  applicationId: z.string(),
  title: z.string().min(1),
  description: z.string().optional(),
  type: z.enum(['PHONE_SCREEN', 'VIDEO', 'ONSITE', 'TECHNICAL', 'PANEL', 'CULTURE_FIT', 'FINAL', 'OTHER']),
  scheduledAt: z.string().optional(),
  duration: z.number().default(60),
  timezone: z.string().default('UTC'),
  location: z.string().optional(),
  interviewerId: z.string(),
  scheduledById: z.string(),
})

// GET /api/interviews - List all interviews
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const status = searchParams.get('status')
    const upcoming = searchParams.get('upcoming')

    const where: any = {
      application: {
        job: {
          organizationId: session.user.organizationId,
        },
      },
    }

    if (status) {
      where.status = status
    }

    if (upcoming === 'true') {
      where.scheduledAt = { gte: new Date() }
      where.status = { in: ['SCHEDULED', 'CONFIRMED'] }
    }

    const [interviews, total] = await Promise.all([
      prisma.interview.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          application: {
            include: {
              candidate: true,
              job: true,
            },
          },
          interviewer: {
            select: { name: true, email: true },
          },
          scheduledBy: {
            select: { name: true, email: true },
          },
          template: true,
        },
        orderBy: { scheduledAt: 'asc' },
      }),
      prisma.interview.count({ where }),
    ])

    return NextResponse.json({
      interviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching interviews:', error)
    return NextResponse.json(
      { error: 'Failed to fetch interviews' },
      { status: 500 }
    )
  }
}

// POST /api/interviews - Create a new interview
export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = interviewSchema.parse(body)

    // Verify application belongs to user's organization
    const application = await prisma.application.findFirst({
      where: {
        id: validatedData.applicationId,
        job: {
          organizationId: session.user.organizationId,
        },
      },
    })

    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 })
    }

    const interview = await prisma.interview.create({
      data: {
        ...validatedData,
        scheduledAt: validatedData.scheduledAt ? new Date(validatedData.scheduledAt) : null,
        status: validatedData.scheduledAt ? 'SCHEDULED' : 'PENDING_SCHEDULE',
      },
      include: {
        application: {
          include: {
            candidate: true,
            job: true,
          },
        },
        interviewer: true,
      },
    })

    // Create activity log
    await prisma.activity.create({
      data: {
        type: 'INTERVIEW_SCHEDULED',
        description: `Interview scheduled with ${interview.interviewer.name}`,
        userId: session.user.id,
        applicationId: validatedData.applicationId,
        candidateId: application.candidateId,
      },
    })

    return NextResponse.json(interview, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    console.error('Error creating interview:', error)
    return NextResponse.json(
      { error: 'Failed to create interview' },
      { status: 500 }
    )
  }
}
