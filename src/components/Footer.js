import Link from 'next/link';
import { BookOpen } from 'lucide-react';

const categories = [
  'Web Development',
  'AI & Machine Learning',
  'UI/UX Design',
  'Data Science',
  'Mobile Development',
  'Career & Productivity',
];

const linkClass =
  'text-sm text-slate-400 transition hover:text-purple-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 text-lg font-bold text-white">
              <BookOpen className="h-5 w-5 text-purple-400" />
              <span>
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  SkillDesk
                </span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">
              Learn practical skills with live workshops led by industry instructors.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Quick Links</h2>
            <ul className="mt-4 space-y-3">
              <li><Link href="/" className={linkClass}>Home</Link></li>
              <li><Link href="/workshops" className={linkClass}>Workshops</Link></li>
              <li><Link href="/dashboard" className={linkClass}>Dashboard</Link></li>
              <li><Link href="/login" className={linkClass}>Login</Link></li>
              <li><Link href="/register" className={linkClass}>Register</Link></li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">Explore Categories</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/workshops?category=${encodeURIComponent(category)}`}
                    className={linkClass}
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © 2026 SkillDesk. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
