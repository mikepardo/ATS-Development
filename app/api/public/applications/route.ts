import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { z } from 'zod'

const applicationSchema = z.object({
  jobId: z.string(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  linkedIn: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
  portfolio: z.string().url().optional().or(z.literal('')),
  location: z.string().optional(),
  currentTitle: z.string().optional(),
  currentCompany: z.string().optional(),
  yearsExperience: z.number().optional(),
  coverLetter: z.string().optional(),
  screeningAnswers: z.array(z.object({
    questionId: z.string(),
    answer: z.string(),
  })).optional(),
})

// POST /api/public/applications - Submit public application
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = applicationSchema.parse(body)

    // Get job and verify it's open
    const job = await prisma.job.findFirst({
      where: {
        id: validatedData.jobId,
        status: 'OPEN',
        publishedAt: { not: null },
      },
      include: {
        organization: true,
      },
    })

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found or not accepting applications' },
        { status: 404 }
      )
    }

    // Create or find candidate
    let candidate = await prisma.candidate.findFirst({
      where: {
        email: validatedData.email,
        organizationId: job.organizationId,
      },
    })

    if (!candidate) {
      candidate = await prisma.candidate.create({
        data: {
          email: validatedData.email,
          firstName: validatedData.firstName,
          lastName: validatedData.lastName,
          phone: validatedData.phone,
          linkedIn: validatedData.linkedIn,
          github: validatedData.github,
          portfolio: validatedData.portfolio,
          location: validatedData.location,
          currentTitle: validatedData.currentTitle,
          currentCompany: validatedData.currentCompany,
          yearsExperience: validatedData.yearsExperience,
          source: 'CAREER_SITE',
          organizationId: job.organizationId,
        },
      })
    }

    // Check if already applied to this job
    const existingApplication = await prisma.application.findFirst({
      where: {
        candidateId: candidate.id,
        jobId: validatedData.jobId,
      },
    })

    if (existingApplication) {
      return NextResponse.json(
        { error: 'You have already applied to this position' },
        { status: 409 }
      )
    }

    // Create application
    const application = await prisma.application.create({
      data: {
        candidateId: candidate.id,
        jobId: validatedData.jobId,
        status: 'NEW',
      },
    })

    // Create screening answers if provided
    if (validatedData.screeningAnswers && validatedData.screeningAnswers.length > 0) {
      await prisma.screeningAnswer.createMany({
        data: validatedData.screeningAnswers.map((answer) => ({
          applicationId: application.id,
          questionId: answer.questionId,
          answer: answer.answer,
        })),
      })
    }

    // Create activity log
    await prisma.activity.create({
      data: {
        type: 'APPLICATION_CREATED',
        description: `Applied to ${job.title}`,
        candidateId: candidate.id,
        applicationId: application.id,
      },
    })

    // In production, send confirmation email here
    // await sendApplicationConfirmationEmail(candidate.email, job.title)

    return NextResponse.json(
      {
        success: true,
        applicationId: application.id,
        message: 'Application submitted successfully',
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    console.error('Error submitting application:', error)
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    )
  }
}
