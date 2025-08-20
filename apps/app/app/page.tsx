import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-4">
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
            <Calendar className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Event Manager
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            A beautiful and intuitive way to manage your events. Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </div>
        
        <Link
          href="/events"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
        >
          Get Started
          <ArrowRight className="w-5 h-5" />
        </Link>
        
        <div className="mt-12 text-sm text-slate-500 dark:text-slate-400">
          <p>Features: Add, search, and delete events with localStorage persistence</p>
        </div>
      </div>
    </div>
  );
}

