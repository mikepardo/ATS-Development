import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/db/prisma'

// GET /api/analytics/hiring-metrics - Hiring metrics with time-series data
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const timeframe = searchParams.get('timeframe') || '90' // days

    const endDate = new Date()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - parseInt(timeframe))

    const orgId = session.user.organizationId

    // Get hired candidates with dates
    const hiredApplications = await prisma.application.findMany({
      where: {
        job: { organizationId: orgId },
        status: 'HIRED',
        hiredAt: { not: null },
      },
      select: {
        hiredAt: true,
        appliedAt: true,
        job: {
          select: {
            id: true,
            title: true,
            department: { select: { name: true } },
          },
        },
      },
    })

    // Calculate time to hire for each
    const timeToHireData = hiredApplications
      .filter(app => app.hiredAt && app.appliedAt)
      .map(app => {
        const days = Math.floor(
          (new Date(app.hiredAt!).getTime() - new Date(app.appliedAt).getTime()) /
            (1000 * 60 * 60 * 24)
        )
        return {
          days,
          hiredAt: app.hiredAt,
          jobTitle: app.job.title,
          department: app.job.department?.name || 'Unknown',
        }
      })

    // Calculate average time to hire
    const avgTimeToHire = timeToHireData.length > 0
      ? Math.round(
          timeToHireData.reduce((sum, item) => sum + item.days, 0) /
            timeToHireData.length
        )
      : 0

    // Get applications by week for trend
    const weeklyApplications = await prisma.$queryRaw<Array<{ week: Date; count: bigint }>>`
      SELECT
        DATE_TRUNC('week', "appliedAt") as week,
        COUNT(*) as count
      FROM "Application" a
      INNER JOIN "Job" j ON a."jobId" = j.id
      WHERE j."organizationId" = ${orgId}
        AND a."appliedAt" >= ${startDate}
        AND a."appliedAt" <= ${endDate}
      GROUP BY week
      ORDER BY week ASC
    `

    // Get hires by week for trend
    const weeklyHires = await prisma.$queryRaw<Array<{ week: Date; count: bigint }>>`
      SELECT
        DATE_TRUNC('week', "hiredAt") as week,
        COUNT(*) as count
      FROM "Application" a
      INNER JOIN "Job" j ON a."jobId" = j.id
      WHERE j."organizationId" = ${orgId}
        AND a."hiredAt" >= ${startDate}
        AND a."hiredAt" <= ${endDate}
        AND a.status = 'HIRED'
      GROUP BY week
      ORDER BY week ASC
    `

    // Get positions filled vs openings
    const positionsData = await prisma.job.findMany({
      where: {
        organizationId: orgId,
        status: { in: ['OPEN', 'CLOSED'] },
      },
      select: {
        openings: true,
        filled: true,
        status: true,
        department: { select: { name: true } },
      },
    })

    const totalOpenings = positionsData.reduce((sum, job) => sum + job.openings, 0)
    const totalFilled = positionsData.reduce((sum, job) => sum + job.filled, 0)
    const fillRate = totalOpenings > 0
      ? Math.round((totalFilled / totalOpenings) * 100)
      : 0

    // Get time to hire by department
    const timeToHireByDept = timeToHireData.reduce((acc, item) => {
      if (!acc[item.department]) {
        acc[item.department] = { total: 0, count: 0 }
      }
      acc[item.department].total += item.days
      acc[item.department].count += 1
      return acc
    }, {} as Record<string, { total: number; count: number }>)

    const timeToHireByDepartment = Object.entries(timeToHireByDept).map(
      ([dept, data]) => ({
        department: dept,
        avgDays: Math.round(data.total / data.count),
      })
    )

    return NextResponse.json({
      summary: {
        avgTimeToHire,
        totalHired: hiredApplications.length,
        totalOpenings,
        totalFilled,
        fillRate,
      },
      trends: {
        applications: weeklyApplications.map(item => ({
          week: item.week,
          count: Number(item.count),
        })),
        hires: weeklyHires.map(item => ({
          week: item.week,
          count: Number(item.count),
        })),
      },
      timeToHire: {
        average: avgTimeToHire,
        byDepartment: timeToHireByDepartment,
        distribution: timeToHireData.map(item => ({
          days: item.days,
          date: item.hiredAt,
        })),
      },
    })
  } catch (error) {
    console.error('Error fetching hiring metrics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch hiring metrics' },
      { status: 500 }
    )
  }
}
