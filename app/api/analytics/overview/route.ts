import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/db/prisma'

// GET /api/analytics/overview - Executive overview metrics
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const timeframe = searchParams.get('timeframe') || '30' // days

    const startDate = new Date()
    startDate.setDate(startDate.getDate() - parseInt(timeframe))

    const orgId = session.user.organizationId

    // Get all key metrics in parallel
    const [
      totalJobs,
      openJobs,
      totalCandidates,
      newCandidates,
      totalApplications,
      newApplications,
      interviewsScheduled,
      upcomingInterviews,
      offersExtended,
      offersAccepted,
      hired,
      avgTimeToHire,
    ] = await Promise.all([
      // Total jobs
      prisma.job.count({
        where: { organizationId: orgId },
      }),

      // Open jobs
      prisma.job.count({
        where: {
          organizationId: orgId,
          status: 'OPEN',
        },
      }),

      // Total candidates
      prisma.candidate.count({
        where: { organizationId: orgId },
      }),

      // New candidates (in timeframe)
      prisma.candidate.count({
        where: {
          organizationId: orgId,
          createdAt: { gte: startDate },
        },
      }),

      // Total applications
      prisma.application.count({
        where: {
          job: { organizationId: orgId },
        },
      }),

      // New applications (in timeframe)
      prisma.application.count({
        where: {
          job: { organizationId: orgId },
          appliedAt: { gte: startDate },
        },
      }),

      // Total interviews scheduled
      prisma.interview.count({
        where: {
          application: {
            job: { organizationId: orgId },
          },
        },
      }),

      // Upcoming interviews
      prisma.interview.count({
        where: {
          application: {
            job: { organizationId: orgId },
          },
          scheduledAt: { gte: new Date() },
          status: { in: ['SCHEDULED', 'CONFIRMED'] },
        },
      }),

      // Offers extended
      prisma.offer.count({
        where: {
          application: {
            job: { organizationId: orgId },
          },
          status: { in: ['SENT', 'VIEWED', 'ACCEPTED'] },
        },
      }),

      // Offers accepted
      prisma.offer.count({
        where: {
          application: {
            job: { organizationId: orgId },
          },
          status: 'ACCEPTED',
        },
      }),

      // Candidates hired
      prisma.application.count({
        where: {
          job: { organizationId: orgId },
          status: 'HIRED',
        },
      }),

      // Average time to hire (mock calculation for now)
      Promise.resolve(28), // In production, calculate from hired applications
    ])

    // Get applications by status for pipeline
    const applicationsByStatus = await prisma.application.groupBy({
      by: ['status'],
      where: {
        job: { organizationId: orgId },
      },
      _count: true,
    })

    // Get applications by source
    const candidatesBySource = await prisma.candidate.groupBy({
      by: ['source'],
      where: {
        organizationId: orgId,
        source: { not: null },
      },
      _count: true,
    })

    // Calculate offer acceptance rate
    const offerAcceptanceRate = offersExtended > 0
      ? Math.round((offersAccepted / offersExtended) * 100)
      : 0

    return NextResponse.json({
      overview: {
        totalJobs,
        openJobs,
        totalCandidates,
        newCandidates,
        totalApplications,
        newApplications,
        interviewsScheduled,
        upcomingInterviews,
        offersExtended,
        offersAccepted,
        hired,
        avgTimeToHire,
        offerAcceptanceRate,
      },
      pipeline: applicationsByStatus.map(item => ({
        status: item.status,
        count: item._count,
      })),
      sources: candidatesBySource.map(item => ({
        source: item.source,
        count: item._count,
      })),
      timeframe: parseInt(timeframe),
    })
  } catch (error) {
    console.error('Error fetching analytics overview:', error)
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    )
  }
}
