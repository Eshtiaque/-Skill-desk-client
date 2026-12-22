'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen, LayoutDashboard, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      router.push('/');
    } catch {
      toast.error('Logout failed');
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-white"
        >
          <BookOpen className="h-6 w-6 text-indigo-400" />
          <span>
            Skill<span className="text-indigo-400">Desk</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 text-sm font-medium text-slate-300">
          <Link href="/workshops" className="transition hover:text-white">
            Workshops
          </Link>

          {loading ? (
            <span className="text-xs text-slate-500">Loading...</span>
          ) : user ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200 transition hover:border-indigo-500 hover:text-white"
              >
                <LayoutDashboard className="h-4 w-4 text-indigo-400" />
                <span>Dashboard</span>
              </Link>

              <span className="hidden rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold capitalize text-indigo-400 sm:inline-block">
                {user.role || 'user'}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-lg bg-rose-600/10 px-3 py-1.5 text-rose-400 transition hover:bg-rose-600 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3 py-1.5 text-slate-200 transition hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-indigo-600 px-4 py-1.5 text-white transition hover:bg-indigo-500"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
