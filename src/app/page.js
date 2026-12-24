'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import api from '@/lib/axios';
import WorkshopCard from '@/components/WorkshopCard';
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Zap,
  MessageCircle,
  CreditCard,
  LayoutDashboard,
} from 'lucide-react';

const CATEGORIES = [
  'Web Development',
  'AI & Machine Learning',
  'UI/UX Design',
  'Data Science',
  'Mobile Development',
  'Career & Productivity',
];

const TECHNOLOGIES = [
  { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
  { name: 'TypeScript', icon: 'typescript/typescript-original.svg' },
  { name: 'React', icon: 'react/react-original.svg' },
  { name: 'Next.js', icon: 'nextjs/nextjs-original.svg', lightSurface: true },
  { name: 'Node.js', icon: 'nodejs/nodejs-original.svg' },
  { name: 'MongoDB', icon: 'mongodb/mongodb-original.svg' },
  { name: 'Python', icon: 'python/python-original.svg' },
  { name: 'PyTorch', icon: 'pytorch/pytorch-original.svg' },
  { name: 'SQL / PostgreSQL', icon: 'postgresql/postgresql-original.svg' },
  { name: 'Docker', icon: 'docker/docker-original.svg' },
  { name: 'Tailwind CSS', icon: 'tailwindcss/tailwindcss-original.svg' },
  { name: 'Figma', icon: 'figma/figma-original.svg' },
  { name: 'Flutter', icon: 'flutter/flutter-original.svg' },
  { name: 'React Native', icon: 'react/react-original.svg' },
  { name: 'Git', icon: 'git/git-original.svg' },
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
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 px-6 py-16 text-center sm:px-12 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs font-medium text-purple-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Live, Hands-on Learning Platform</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Master Practical Skills with{' '}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Expert-Led Workshops
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-base text-slate-400">
            Discover focused live sessions, reserve your seat in seconds, and build
            real-world experience across development, AI, design, and data.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/workshops"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:from-purple-500 hover:to-pink-500"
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
              className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6"
            >
              <Icon className="h-6 w-6 text-purple-400" />
              <h3 className="mt-3 font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
            </div>
          );
        })}
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
              Featured Workshops
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Hand-picked upcoming sessions open for booking.
            </p>
          </div>
          <Link
            href="/workshops"
            className="flex items-center gap-1 text-sm font-medium text-purple-400 hover:underline"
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
                className="h-72 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/90"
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
        <div>
          <h2 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
            Popular Categories
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Find a workshop that fits what you want to learn next.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/workshops?category=${encodeURIComponent(cat)}`}
              className="rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-center text-xs font-medium text-slate-300 transition hover:border-purple-500 hover:text-white"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="text-center">
          <h2 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
            How It Works
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Start learning in three simple steps.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              number: '01',
              title: 'Browse Live Workshops',
              description: 'Explore practical sessions and find the right instructor and topic.',
            },
            {
              number: '02',
              title: 'Book & Pay Securely',
              description: 'Reserve an available seat and complete checkout securely with Stripe.',
            },
            {
              number: '03',
              title: 'Join & Track',
              description: 'Keep your bookings and workshop details together in your dashboard.',
            },
          ].map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6"
            >
              <span className="text-sm font-bold tracking-widest text-purple-400">
                {step.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="text-center">
          <h2 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
            Technologies &amp; Languages You&apos;ll Master
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Build practical skills with tools used across today&apos;s tech industry.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {TECHNOLOGIES.map((technology) => (
            <div
              key={technology.name}
              className="tech-float flex min-h-24 items-center gap-3 rounded-xl  px-4 py-4 transition duration-300 hover:-translate-y-1 hover:border-purple-500/60 hover:shadow-lg hover:shadow-purple-500/10"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                  technology.lightSurface ? 'bg-white p-1.5' : 'bg-slate-800 p-1.5'
                }`}
              >
                <Image
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${technology.icon}`}
                  alt={`${technology.name} logo`}
                  width={40}
                  height={40}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="text-sm font-medium text-slate-200">
                {technology.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="text-center">
          <h2 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
            Why SkillDesk?
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            A complete path from discovering a workshop to tracking your progress.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              title: 'Live Q&A with Mentors',
              description:
                'Ask questions in real time and learn directly from experienced instructors.',
              accent: 'border-purple-500/30',
            },
            {
              icon: CreditCard,
              title: 'Verified Seat Booking',
              description:
                'Reserve available seats with a secure Stripe Checkout flow.',
              accent: 'border-fuchsia-500/30',
            },
            {
              icon: LayoutDashboard,
              title: 'Role-Based Learning Dashboard',
              description:
                'Manage workshops and bookings with tools tailored to your role.',
              accent: 'border-pink-500/30',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`rounded-2xl border ${item.accent} bg-slate-900/90 p-6`}
              >
                <Icon className="h-6 w-6 text-fuchsia-400" />
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl  px-6 py-10 text-center sm:px-10 sm:py-12">
        <h2 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
          Ready to build your next skill?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">
          Explore expert-led workshops or create a free account to get started.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/workshops"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:from-purple-500 hover:to-pink-500"
          >
            Explore Workshops
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/register"
            className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-purple-500 hover:text-white"
          >
            Create a Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
