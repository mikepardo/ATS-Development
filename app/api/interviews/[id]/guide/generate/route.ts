import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/db/prisma'
import { generateInterviewGuide } from '@/lib/ai/openai'

// POST /api/interviews/[id]/guide/generate - Generate interview guide with AI
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get interview with related data
    const interview = await prisma.interview.findFirst({
      where: {
        id: params.id,
        application: {
          job: {
            organizationId: session.user.organizationId,
          },
        },
      },
      include: {
        application: {
          include: {
            candidate: {
              include: {
                resumes: {
                  where: { isPrimary: true },
                  take: 1,
                },
              },
            },
            job: true,
          },
        },
      },
    })

    if (!interview) {
      return NextResponse.json({ error: 'Interview not found' }, { status: 404 })
    }

    const { application } = interview
    const { candidate, job } = application
    const resume = candidate.resumes[0]

    if (!resume) {
      return NextResponse.json(
        { error: 'No resume found for candidate' },
        { status: 400 }
      )
    }

    // Build job description
    const jobDescription = `${job.title}\n\n${job.description}\n\nRequirements:\n${job.requirements || ''}\n\nResponsibilities:\n${job.responsibilities || ''}`

    // Build candidate resume text
    const candidateResume = resume.parsedText || `${candidate.firstName} ${candidate.lastName}\n${candidate.currentTitle} at ${candidate.currentCompany}\n\nSkills: ${resume.skills.join(', ')}`

    // Generate interview guide with AI
    const guide = await generateInterviewGuide(
      job.title,
      jobDescription,
      candidateResume,
      interview.type
    )

    // Update interview with generated guide
    const updatedInterview = await prisma.interview.update({
      where: { id: params.id },
      data: {
        interviewGuide: guide,
      },
      include: {
        application: {
          include: {
            candidate: true,
            job: true,
          },
        },
      },
    })

    return NextResponse.json({
      interview: updatedInterview,
      guide,
    })
  } catch (error) {
    console.error('Error generating interview guide:', error)
    return NextResponse.json(
      { error: 'Failed to generate interview guide' },
      { status: 500 }
    )
  }
}

// GET /api/interviews/[id]/guide - Get interview guide
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const interview = await prisma.interview.findFirst({
      where: {
        id: params.id,
        application: {
          job: {
            organizationId: session.user.organizationId,
          },
        },
      },
      include: {
        application: {
          include: {
            candidate: true,
            job: true,
          },
        },
        template: true,
      },
    })

    if (!interview) {
      return NextResponse.json({ error: 'Interview not found' }, { status: 404 })
    }

    return NextResponse.json({
      guide: interview.interviewGuide,
      template: interview.template,
    })
  } catch (error) {
    console.error('Error fetching interview guide:', error)
    return NextResponse.json(
      { error: 'Failed to fetch interview guide' },
      { status: 500 }
    )
  }
}
