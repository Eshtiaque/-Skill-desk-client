'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/axios';
import WorkshopCard from '@/components/WorkshopCard';
import { ArrowRight, Sparkles, BookOpen, ShieldCheck, Zap } from 'lucide-react';

const CATEGORIES = [
  'Web Development',
  'AI & Machine Learning',
  'UI/UX Design',
  'Data Science',
  'Mobile Development',
  'Career & Productivity',
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    api
      .get('/workshops?limit=3')
      .then(({ data }) => {
        if (active) setFeatured(data?.workshops || data?.data || []);
      })
      .catch((err) => {
        if (active) console.error('Failed to load featured workshops:', err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-20 pb-10">
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/50 px-6 py-16 text-center sm:px-12 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Live, Hands-on Learning Platform</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Master Practical Skills with{' '}
            <span className="text-indigo-400">Expert-Led Workshops</span>
          </h1>
          <p className="mx-auto max-w-xl text-base text-slate-400">
            Discover focused live sessions, reserve your seat in seconds, and build
            real-world experience across development, AI, design, and data.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/workshops"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              <span>Explore Workshops</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            icon: BookOpen,
            title: 'Focused Live Sessions',
            desc: 'Short, practical workshops designed around real projects.',
          },
          {
            icon: ShieldCheck,
            title: 'Verified Instructors',
            desc: 'Learn directly from experienced practitioners and mentors.',
          },
          {
            icon: Zap,
            title: 'Instant Seat Booking',
            desc: 'Check live availability and manage bookings from one dashboard.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <Icon className="h-6 w-6 text-indigo-400" />
              <h3 className="mt-3 font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
            </div>
          );
        })}
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-white">Featured Workshops</h2>
            <p className="mt-1 text-sm text-slate-400">
              Hand-picked upcoming sessions open for booking.
            </p>
          </div>
          <Link
            href="/workshops"
            className="flex items-center gap-1 text-sm font-medium text-indigo-400 hover:underline"
          >
            <span>View all</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50"
              />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-800 p-10 text-center text-sm text-slate-400">
            No workshops published yet. Create one from your Instructor Dashboard!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featured.map((w) => (
              <WorkshopCard key={w._id} workshop={w} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-white">Browse by Category</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/workshops?category=${encodeURIComponent(cat)}`}
              className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-center text-xs font-medium text-slate-300 transition hover:border-indigo-500 hover:text-white"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
        © 2026 SkillDesk. Built with Next.js, Express &amp; MongoDB.
      </footer>
    </div>
  );
}
