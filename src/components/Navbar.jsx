'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  BookOpen,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

const ROLE_AVATARS = {
  admin: {
    initial: 'A',
    ring: 'from-purple-500 via-fuchsia-500 to-pink-500',
    glow: 'shadow-purple-500/25',
  },
  instructor: {
    initial: 'I',
    ring: 'from-purple-500 via-fuchsia-500 to-pink-500',
    glow: 'shadow-purple-500/25',
  },
  student: {
    initial: 'S',
    ring: 'from-purple-500 via-fuchsia-500 to-pink-500',
    glow: 'shadow-purple-500/25',
  },
};

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const roleAvatar = ROLE_AVATARS[user?.role] || {
    initial: user?.name?.charAt(0)?.toUpperCase() || 'U',
    ring: 'from-purple-500 via-fuchsia-500 to-pink-500',
    glow: 'shadow-purple-500/20',
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      router.push('/');
    } catch {
      toast.error('Logout failed');
    }
  };

  const navLinkClass = (href) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
        ? 'bg-purple-500/10 text-purple-300'
        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
    }`;

  return (
    <nav className="sticky top-0 z-50   bg-slate-950/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-3 whitespace-nowrap px-4 py-3 sm:px-6 lg:px-8 md:flex-wrap">
        <Link
          href="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="flex shrink-0 items-center gap-2 text-xl font-bold text-white"
          aria-label="SkillDesk home"
        >
          <BookOpen className="h-6 w-6 text-purple-400" />
          <span>
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              SkillDesk
            </span>
          </span>
        </Link>

        <div className="hidden flex-wrap items-center justify-end gap-1.5 sm:gap-2 md:flex">
          <Link href="/workshops" className={navLinkClass('/workshops')}>
            Workshops
          </Link>

          {loading ? (
            <span className="px-2 text-xs text-slate-500" aria-live="polite">
              Loading...
            </span>
          ) : user ? (
            <>
              <Link
                href="/dashboard"
                className={`flex items-center gap-1.5 ${navLinkClass('/dashboard')}`}
              >
                <LayoutDashboard className="h-4 w-4 text-purple-400" />
                <span>Dashboard</span>
              </Link>

              <details className="group relative">
                <summary
                  className="flex cursor-pointer list-none items-center gap-2 rounded-full p-1 pr-2 text-slate-200 transition hover:bg-slate-800 [&::-webkit-details-marker]:hidden"
                  aria-label="Open account menu"
                >
                  <span
                    className={`rounded-full bg-gradient-to-br ${roleAvatar.ring} p-0.5 shadow-lg ${roleAvatar.glow}`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
                      {roleAvatar.initial}
                    </span>
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition group-open:rotate-180" />
                </summary>

                <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-slate-800 bg-slate-900 p-3 shadow-2xl shadow-black/30">
                  <div className="border-b border-slate-800 px-2 pb-3">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name || 'SkillDesk User'}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{user.email}</p>
                    <span className="mt-2 inline-flex rounded-full bg-purple-500/10 px-2.5 py-1 text-xs font-medium capitalize text-purple-300">
                      {user.role || 'user'}
                    </span>
                  </div>
                  <div className="space-y-1 pt-2">
                    <Link
                      href="/dashboard"
                      className="block rounded-lg px-2 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white"
                    >
                      Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-rose-300 transition hover:bg-rose-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </div>
              </details>
            </>
          ) : (
            <>
              <Link href="/login" className={navLinkClass('/login')}>
                Login
              </Link>
              <Link
                href="/register"
                className={`rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:from-purple-500 hover:to-pink-500 ${
                  pathname === '/register' ? 'ring-1 ring-purple-300' : ''
                }`}
              >
                Register
              </Link>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 md:hidden">
          {!loading && user && (
            <span
              className={`rounded-full bg-gradient-to-br ${roleAvatar.ring} p-0.5 shadow-lg ${roleAvatar.glow}`}
              aria-label={`${user.role || 'user'} account`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
                {roleAvatar.initial}
              </span>
            </span>
          )}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-200 transition hover:border-purple-500/50 hover:text-white"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-t border-slate-800 bg-slate-950/95 px-4 py-3 shadow-xl shadow-black/20 md:hidden sm:px-6"
        >
          <nav className="mx-auto max-w-7xl space-y-1">
            <Link
              href="/workshops"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block ${navLinkClass('/workshops')}`}
            >
              Workshops
            </Link>

            {loading ? (
              <p className="px-3 py-2 text-xs text-slate-500" aria-live="polite">
                Loading account...
              </p>
            ) : user ? (
              <>
                <div className="my-2 flex items-center gap-3 border-y border-slate-800 px-3 py-3">
                  <span
                    className={`rounded-full bg-gradient-to-br ${roleAvatar.ring} p-0.5 shadow-lg ${roleAvatar.glow}`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
                      {roleAvatar.initial}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name || 'SkillDesk User'}
                    </p>
                    <p className="truncate text-xs text-slate-400">{user.email}</p>
                    <p className="mt-0.5 text-xs capitalize text-purple-300">
                      {user.role || 'user'}
                    </p>
                  </div>
                </div>
                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-2 ${navLinkClass('/dashboard')}`}
                >
                  <LayoutDashboard className="h-4 w-4 text-purple-400" />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    setIsMobileMenuOpen(false);
                    await handleLogout();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-rose-300 transition hover:bg-rose-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block ${navLinkClass('/login')}`}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-2 text-sm font-semibold text-white transition hover:from-purple-500 hover:to-pink-500 ${
                    pathname === '/register' ? 'ring-1 ring-purple-300' : ''
                  }`}
                >
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </nav>
  );
}
