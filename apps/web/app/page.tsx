import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h1 className="text-4xl font-bold tracking-tight">
          Crack Your Dream Job With AI-Powered Interview Preparation
        </h1>
        <p className="mt-4 text-muted-foreground">
          InterviewAI Pro generates personalized questions, mock interviews, resume ATS scoring, and detailed performance reports.
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href="/pricing"
            className="rounded-lg bg-black px-4 py-2 text-white hover:opacity-90 dark:bg-white dark:text-black"
          >
            Start Free
          </Link>
          <a
            href="#"
            className="rounded-lg border px-4 py-2 hover:bg-muted"
          >
            Watch Demo
          </a>
        </div>
      </div>
    </main>
  );
}

