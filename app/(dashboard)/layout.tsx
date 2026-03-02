import { auth } from '@/auth'
import { redirect } from 'next/navigation'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold text-primary-500">TalentFlow</h1>
              <nav className="flex space-x-4">
                <a href="/dashboard" className="text-gray-700 hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium">
                  Dashboard
                </a>
                <a href="/dashboard/positions" className="text-gray-700 hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium">
                  Positions
                </a>
                <a href="/dashboard/jobs" className="text-gray-700 hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium">
                  Jobs
                </a>
                <a href="/dashboard/candidates" className="text-gray-700 hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium">
                  Candidates
                </a>
                <a href="/dashboard/interviews" className="text-gray-700 hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium">
                  Interviews
                </a>
                <a href="/dashboard/analytics" className="text-gray-700 hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium">
                  Analytics
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{session.user?.email}</span>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}
