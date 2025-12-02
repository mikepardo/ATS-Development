import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/db/prisma'
import { analyzeResume } from '@/lib/ai/openai'

// POST /api/candidates/[id]/resumes - Upload a resume
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if candidate belongs to user's organization
    const candidate = await prisma.candidate.findFirst({
      where: {
        id: params.id,
        organizationId: session.user.organizationId,
      },
    })

    if (!candidate) {
      return NextResponse.json({ error: 'Candidate not found' }, { status: 404 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File
    const jobId = formData.get('jobId') as string | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only PDF and DOCX files are allowed.' },
        { status: 400 }
      )
    }

    // In production, you would:
    // 1. Upload file to S3/R2
    // 2. Parse the file content (PDF/DOCX)
    // 3. Extract structured data
    // For now, we'll create a mock resume entry

    const fileUrl = `/uploads/resumes/${params.id}/${file.name}` // Mock URL
    const parsedText = `Mock parsed text from ${file.name}` // Mock parsing

    // Extract basic info from parsed text (mock)
    const mockSkills = ['JavaScript', 'React', 'Node.js', 'TypeScript']
    const mockWorkHistory = [
      {
        company: 'Tech Corp',
        title: 'Senior Developer',
        startDate: '2020-01',
        endDate: '2024-01',
        description: 'Led development of key features',
      },
    ]
    const mockEducation = [
      {
        institution: 'State University',
        degree: 'BS Computer Science',
        graduationYear: 2019,
      },
    ]

    // Create resume record
    const resume = await prisma.resume.create({
      data: {
        candidateId: params.id,
        fileName: file.name,
        fileUrl,
        fileSize: file.size,
        mimeType: file.type,
        parsedText,
        parsedData: {
          name: `${candidate.firstName} ${candidate.lastName}`,
          email: candidate.email,
        },
        workHistory: mockWorkHistory,
        education: mockEducation,
        skills: mockSkills,
        isPrimary: true, // Make this the primary resume
      },
    })

    // If this is the first resume, mark it as primary
    // Otherwise, unmark other resumes as primary
    await prisma.resume.updateMany({
      where: {
        candidateId: params.id,
        id: { not: resume.id },
      },
      data: {
        isPrimary: false,
      },
    })

    // Update candidate with extracted skills
    await prisma.candidate.update({
      where: { id: params.id },
      data: {
        aiSkillsExtracted: mockSkills,
      },
    })

    // If jobId provided, run AI analysis
    let analysis = null
    if (jobId) {
      const job = await prisma.job.findFirst({
        where: {
          id: jobId,
          organizationId: session.user.organizationId,
        },
      })

      if (job) {
        try {
          const jobDescription = `${job.title}\n\n${job.description}\n\nRequirements:\n${job.requirements || ''}\n\nResponsibilities:\n${job.responsibilities || ''}`
          analysis = await analyzeResume(parsedText, jobDescription)

          // Create or update application with analysis
          const application = await prisma.application.upsert({
            where: {
              candidateId_jobId: {
                candidateId: params.id,
                jobId: jobId,
              },
            },
            create: {
              candidateId: params.id,
              jobId: jobId,
              resumeId: resume.id,
              matchScore: analysis.overallScore,
              matchGrade: analysis.grade as any,
              matchExplanation: analysis.explanation,
              suitabilityReport: analysis,
              strengthsAnalysis: analysis.strengths || [],
              concernsAnalysis: analysis.concerns || [],
              investigationAreas: analysis.investigationAreas || [],
              status: 'NEW',
            },
            update: {
              resumeId: resume.id,
              matchScore: analysis.overallScore,
              matchGrade: analysis.grade as any,
              matchExplanation: analysis.explanation,
              suitabilityReport: analysis,
              strengthsAnalysis: analysis.strengths || [],
              concernsAnalysis: analysis.concerns || [],
              investigationAreas: analysis.investigationAreas || [],
            },
          })

          analysis.applicationId = application.id
        } catch (error) {
          console.error('Error analyzing resume:', error)
          // Continue even if analysis fails
        }
      }
    }

    return NextResponse.json({ resume, analysis }, { status: 201 })
  } catch (error) {
    console.error('Error uploading resume:', error)
    return NextResponse.json(
      { error: 'Failed to upload resume' },
      { status: 500 }
    )
  }
}

// GET /api/candidates/[id]/resumes - Get all resumes for a candidate
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if candidate belongs to user's organization
    const candidate = await prisma.candidate.findFirst({
      where: {
        id: params.id,
        organizationId: session.user.organizationId,
      },
    })

    if (!candidate) {
      return NextResponse.json({ error: 'Candidate not found' }, { status: 404 })
    }

    const resumes = await prisma.resume.findMany({
      where: { candidateId: params.id },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ resumes })
  } catch (error) {
    console.error('Error fetching resumes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch resumes' },
      { status: 500 }
    )
  }
}
