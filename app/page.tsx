export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary-500 mb-4">
          TalentFlow
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Modern ATS for Growing Teams
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/dashboard"
            className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition"
          >
            Go to Dashboard
          </a>
          <a
            href="/careers"
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            View Jobs
          </a>
        </div>
      </div>
    </main>
  );
}
